// Shared behaviour of the sub-page request forms ([data-request-form]):
// German inline errors, focus on the first invalid field, and a confirmation
// panel after a valid submit.
//
// The forms are placeholders and cannot send anything: input is never read,
// stored or put into the page; without JS method="dialog" makes the submit a
// no-op; and the CSP in BaseLayout (form-action 'none') blocks it a third time.
//
// TODO(Nimbus): nothing is sent yet, and the confirmation says so. Before going
// live: loosen the CSP for the endpoint, add server-side validation, a honeypot
// and a rate limit. Replace the
// marked spot once the Nimbus Cloud endpoint is known.
document.querySelectorAll<HTMLFormElement>("[data-request-form]").forEach((form) => {
  const body = form.querySelector<HTMLElement>("[data-form-body]");
  const done = form.querySelector<HTMLElement>("[data-form-done]");
  if (!body || !done) return;

  form.noValidate = true; // Own messages replace the browser's; without JS the native ones stay.
  const controls = Array.from(form.querySelectorAll<HTMLInputElement>(".field input, .field textarea, .field select"));

  const validate = (control: HTMLInputElement) => {
    const field = control.closest<HTMLElement>(".field");
    const error = field?.querySelector<HTMLElement>(".field__error");
    const valid = control.checkValidity();
    field?.classList.toggle("is-invalid", !valid);
    control.setAttribute("aria-invalid", String(!valid));
    if (error?.id) {
      if (valid) control.removeAttribute("aria-describedby");
      else control.setAttribute("aria-describedby", error.id);
    }
    return valid;
  };

  controls.forEach((control) => {
    // Re-check only fields that already show an error, never while first typing.
    control.addEventListener("input", () => {
      if (control.getAttribute("aria-invalid") === "true") validate(control);
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const invalid = controls.filter((control) => !validate(control));
    if (invalid.length > 0) {
      invalid[0].focus();
      return;
    }
    // TODO(Nimbus): send `new FormData(form)` here.
    body.hidden = true;
    done.hidden = false;
    done.focus();
  });
});
