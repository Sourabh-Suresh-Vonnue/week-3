async function getGithubUser(username, controller) {
  let response = await fetch(`https://api.github.com/users/${username}`, controller.signal);

  if (response.status == 404) {
    throw new HttpError('user not found');
  }
  if (response.status == 403 || response.status == 429) {
    throw new HttpError('rate limited');
  }

  let userDetails = await response.json();

  const { avatar_url, name, bio, location, followers, following } = userDetails;
  return { avatar_url, name, bio, location, followers, following };
}
// getGithubUser('Sourabh-Suresh-Vonnue');

async function getGithubUserRepo(username, controller) {
  let response = await fetch(`https://api.github.com/users/${username}/repos`, controller.signal);

  if (response.status == 404) {
    throw new HttpError('user not found');
  }
  if (response.status == 403 || response.status == 429) {
    throw new HttpError('rate limited');
  }

  let reposDetails = await response.json();

  let topRepos = reposDetails
    .map((repoDetails) => {
      const { name, description, language, stargazers_count: stars } = repoDetails;
      return { name, description, language, stars };
    })
    .sort((a, b) => b.stars - a.stars)
    .slice(0, 6);
  return topRepos;
}
// getGithubUserRepo('Sourabh-Suresh-Vonnue');

class HttpError extends Error {
  constructor(message) {
    super(message);
  }
}

const userSearchForm = document.getElementById('user-search-form');
const inputField = userSearchForm.querySelector('#username');
userSearchForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const input = inputField.value.trim();
  if (input == '') return;

  if (controller) {
    controller.abort();
  }
  controller = new AbortController();
  avatar.setAttribute('src', '');
  name.textContent = 'Name';
  bio.textContent = 'bio';
  loc.textContent = 'location';

  followersCount.textContent = '';
  followingCount.textContent = '';

  repos.replaceChildren();

  updateProfile(input, controller);
});

let controller = null;

const avatar = document.getElementById('avatar');
const name = document.getElementById('name');
const bio = document.getElementById('bio');
const loc = document.getElementById('location');

const followersCount = document.querySelector('#followers .count');
const followingCount = document.querySelector('#following .count');

const repos = document.getElementById('repos');

async function updateProfile(username, controller) {
  try {
    let userDetails = await getGithubUser(username, controller);
    let topRepos = await getGithubUserRepo(username, controller);

    avatar.setAttribute('src', userDetails.avatar_url);
    name.textContent = userDetails.name;
    bio.textContent = userDetails.bio;
    loc.textContent = userDetails.location;

    followersCount.textContent = userDetails.followers;
    followingCount.textContent = userDetails.following;

    topRepos.forEach((repo) => {
      let repoItem = document.createElement('li');
      repoItem.classList.add('repo');
      repoItem.innerHTML = `<h3></h3>
            <p class="desc"></p>
            <div class="language-tags"></div>
            <div class="stars"><span class="count"></span> &star;</div>`;
      repoItem.querySelector('h3').textContent = repo.name;
      repoItem.querySelector('.desc').textContent = repo.description;
      repoItem.querySelector('.language-tags').textContent = repo.language;
      repoItem.querySelector('.stars > .count').textContent = repo.stars;
      repos.appendChild(repoItem);
    });
  } catch (err) {
    avatar.setAttribute('src', '');
    name.textContent = 'Name';
    bio.textContent = 'bio';
    loc.textContent = 'location';

    followersCount.textContent = '';
    followingCount.textContent = '';

    repos.replaceChildren();
    if (err instanceof HttpError) {
      alert(err.message);
    } else if (err.message == 'AbortError') {
      console.log(err.message);
    } else {
      alert('Result currently unavailable');
    }
  }
}
