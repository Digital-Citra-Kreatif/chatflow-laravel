/** The badge colour of a submission's status: green is done, red is in the way out, grey is neutral. */
export function statusTone(status: string): 'success' | 'secondary' | 'destructive' {
  if (status === 'completed') return 'success';
  return status === 'spam' || status === 'trash' ? 'destructive' : 'secondary';
}
