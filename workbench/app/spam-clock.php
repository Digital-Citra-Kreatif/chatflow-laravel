<?php
namespace ChatFlow\Laravel\Spam;

// Workbench only. Keep the two real submits in the same rate window even
// when the wall clock rolls over while the visitor answers the questions.
function time(): int {
	return (int) request()->header( 'X-Workbench-Spam-Time', \time() );
}
