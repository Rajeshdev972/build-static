// // public/js/contact-sub.js
// document.addEventListener('DOMContentLoaded', () => {
//   const form = document.getElementById('contactForm') || document.querySelector('form');
//   if (!form) return;

//   const workerEndpoint = (window.API_CONTACT_URL && window.API_CONTACT_URL.replace(/\/$/, '')) || 'https://floral-paper-24fc.gameignis.workers.dev/';
//   const endpoint = workerEndpoint + '/'; // Worker root handles POST https://floral-paper-24fc.gameignis.workers.dev/

//   form.addEventListener('submit', async (e) => {
//     e.preventDefault();
//     if (!form.checkValidity()) { form.classList.add('was-validated'); return; }

//     const data = Object.fromEntries(new FormData(form).entries());

//     try {
//       const res = await fetch(endpoint, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(data),
//       });
//       const json = await res.json();
//       if (res.ok && json.ok) {
//         let msgContainer = document.getElementById('contact-msg');
//   if (!msgContainer) {
//     // if the element doesn't exist, create it and append before the form
//     msgContainer = document.createElement('div');
//     msgContainer.id = 'contact-msg';
//     form.parentNode.insertBefore(msgContainer, form); // adjust where you want it
//   }

//   // success HTML to insert
//   const successHTML = `
//     <div class="row">
//       <div class="col-lg-7">
//         <div class="alert alert-success" role="alert">
//           ✅ Thanks! Your message has been received. We’ll get back to you shortly.
//         </div>
//       </div>
//     </div>
//   `;

//   // insert the HTML (use insertAdjacentHTML to avoid replacing other content)
//   msgContainer.insertAdjacentHTML('beforeend', successHTML);

//   // optional: clear the form and validation UI
//   form.reset();
//   form.classList.remove('was-validated');

//   // scroll the message into view smoothly
//   msgContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });

//   // optionally remove the message after X ms (here 8 seconds). Remove this block if you want it to stay.
//   setTimeout(() => {
//     const alertEl = msgContainer.querySelector('.alert');
//     if (alertEl) {
//       // fade out (CSS transition assumed) or just remove
//       alertEl.remove();
//       // if container is empty, remove it too
//       if (!msgContainer.innerHTML.trim()) msgContainer.remove();
//     }
//   }, 8000);

//   return;

//       } else {
//         alert(json.error || 'Submission failed');
//       }
//     } catch (err) {
//       console.error(err);
//       alert('Network error, try later');
//     }
//   });
// });


// public/js/contact-sub.js
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contactForm') || document.querySelector('form');
  if (!form) return;

  // Use capture so this runs before other bubble-phase submit listeners
  form.addEventListener('submit', async (e) => {
    // ensure we stop other listeners and native submit
    e.preventDefault();
    e.stopImmediatePropagation();

    if (!form.checkValidity()) {
      form.classList.add('was-validated');
      return;
    }

    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch((window.API_CONTACT_URL && window.API_CONTACT_URL.replace(/\/$/, '')) || 'https://floral-paper-24fc.gameignis.workers.dev/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (res.ok && json.ok) {
        // success UI (same as your snippet)
        let msgContainer = document.getElementById('contact-msg');
        if (!msgContainer) {
          msgContainer = document.createElement('div');
          msgContainer.id = 'contact-msg';
          form.parentNode.insertBefore(msgContainer, form);
        }
        const successHTML = `
          <div class="row">
            <div class="col-lg-7">
              <div class="alert alert-success" role="alert">
                ✅ Thanks! Your message has been received. We’ll get back to you shortly.
              </div>
            </div>
          </div>`;
        msgContainer.insertAdjacentHTML('beforeend', successHTML);
        form.reset();
        form.classList.remove('was-validated');
        msgContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
        setTimeout(() => {
          const alertEl = msgContainer.querySelector('.alert');
          if (alertEl) {
            alertEl.remove();
            if (!msgContainer.innerHTML.trim()) msgContainer.remove();
          }
        }, 8000);
        return;
      } else {
        alert(json.error || 'Submission failed');
      }
    } catch (err) {
      console.error(err);
      alert('Network error, try later');
    }
  }, { capture: true }); // <<-- important
});
