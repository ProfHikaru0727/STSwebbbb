const topicButton = document.querySelector('.toggle-button');
const topicsList = document.querySelector('.topics');
const topicLinks = document.querySelectorAll('.topics a');


topicButton.addEventListener('click', () => {
  topicsList.classList.toggle('show');
});


topicLinks.forEach(link => {
  link.addEventListener('click', () => {
    topicsList.classList.remove('show');
  });
});


window.addEventListener('load', () => {
  topicsList.classList.remove('show');
});
