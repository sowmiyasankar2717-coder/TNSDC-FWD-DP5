function submitForm(event) {

  event.preventDefault();

  const name = document.getElementById('name').value;

  const email = document.getElementById('email').value;

  const message = document.getElementById('message').value;

  alert(`Thank you, ${name}! Your message has been sent.`);

}

function showDetails(projectName) {

  alert(`${projectName} details coming soon!`);

}