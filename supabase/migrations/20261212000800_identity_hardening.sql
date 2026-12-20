-- Sprint 3 identity hardening. RF-005/PD-002 remain unapproved.
-- Keep the append-only implementation unavailable to API clients until an
-- installation has approved and versioned legal documents.

revoke execute on function public.record_consent(text, text, text) from authenticated;

comment on function public.record_consent(text, text, text) is
  'Blocked for API clients pending PD-002. Enable only through a reviewed incremental migration after legal documents are approved.';
