<?php
namespace ChatFlow\Laravel\Forms;

/**
 * Part of a form laid over what is there, so that whoever changes one question sends only that
 * question, and whatever is left out stays as it was:
 *
 * - objects merge key by key, and null removes a key;
 * - items with an id (questions, options, endings, buttons, emails; variables by key) merge by it.
 *   One with a new id is added: at the end, or after another with "after" ("after": null puts it
 *   first), which also moves an item. Only "remove": true takes one out;
 * - conditions, default values and plain lists are replaced as a whole.
 */
final class Patch {
	/** Read as one value: half of an old condition and half of a new one would make a third. */
	private const WHOLE = array( 'if', 'then', 'showIf', 'conditions', 'defaultValue' );

	/**
	 * @param array<string,mixed> $current
	 * @param array<string,mixed> $changes
	 * @return array<string,mixed>
	 * @throws \InvalidArgumentException When an item can't be told apart or placed; the message names it.
	 */
	public static function apply( array $current, array $changes, string $path = '' ): array {
		foreach ( $changes as $key => $value ) {
			$at = '' === $path ? (string) $key : $path . '.' . $key;
			if ( null === $value ) {
				unset( $current[ $key ] );
			} elseif ( ! is_array( $value ) || in_array( $key, self::WHOLE, true ) ) {
				$current[ $key ] = $value;
			} elseif ( self::identified( $current[ $key ] ?? array() ) || self::identified( $value ) ) {
				$current[ $key ] = self::items( $current[ $key ] ?? array(), $value, $at );
			} elseif ( array() === $value ) {
				// An empty object reads the same as an empty list here: it changes nothing in an object.
				$current[ $key ] = array_is_list( $current[ $key ] ?? array() ) ? array() : $current[ $key ];
			} elseif ( array_is_list( $value ) ) {
				$current[ $key ] = $value;
			} else {
				$old             = $current[ $key ] ?? array();
				$current[ $key ] = self::apply( is_array( $old ) && ! array_is_list( $old ) ? $old : array(), $value, $at );
			}
		}
		return $current;
	}

	/** Whether this is a list of items that carry their own id (or, for variables, key). */
	private static function identified( mixed $list ): bool {
		if ( ! is_array( $list ) || ! $list || ! array_is_list( $list ) ) {
			return false;
		}
		return array() !== array_filter( $list, static fn( mixed $item ): bool => null !== self::identity( $item ) );
	}

	private static function identity( mixed $item ): ?string {
		$id = is_array( $item ) ? $item['id'] ?? $item['key'] ?? null : null;
		return is_string( $id ) && '' !== $id ? $id : null;
	}

	/**
	 * @param array<mixed> $current
	 * @param array<mixed> $changes
	 * @return list<mixed>
	 */
	private static function items( array $current, array $changes, string $path ): array {
		if ( ! array_is_list( $changes ) ) {
			throw new \InvalidArgumentException( $path . ' is a list: send [{"id": …, …}], with only the items that change.' );
		}
		$items = array();
		foreach ( $current as $item ) {
			$items[ (string) self::identity( $item ) ] = $item;
		}
		foreach ( $changes as $index => $change ) {
			$id = self::identity( $change );
			if ( null === $id ) {
				throw new \InvalidArgumentException( $path . '[' . $index . '] needs its id, to tell which item it changes or adds.' );
			}
			$moves = array_key_exists( 'after', $change );
			$after = $change['after'] ?? null;
			if ( ! empty( $change['remove'] ) ) {
				if ( ! isset( $items[ $id ] ) ) {
					throw new \InvalidArgumentException( $path . ' has no "' . $id . '" to remove. It has: ' . implode( ', ', array_keys( $items ) ) . '.' );
				}
				unset( $items[ $id ] );
				continue;
			}
			unset( $change['after'], $change['remove'] );
			$item = self::apply( $items[ $id ] ?? array(), $change, $path . '[' . $id . ']' );
			if ( ! $moves ) {
				$items[ $id ] = $item;
				continue;
			}
			unset( $items[ $id ] );
			if ( null !== $after && ( ! is_string( $after ) || ! isset( $items[ $after ] ) ) ) {
				throw new \InvalidArgumentException( $path . '[' . $id . '].after must be the id of another item here, or null for the first place. It has: ' . implode( ', ', array_keys( $items ) ) . '.' );
			}
			$place = null === $after ? 0 : 1 + (int) array_search( $after, array_map( 'strval', array_keys( $items ) ), true );
			$items = array_slice( $items, 0, $place, true ) + array( $id => $item ) + array_slice( $items, $place, null, true );
		}
		return array_values( $items );
	}
}
