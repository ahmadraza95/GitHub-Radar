let input = document.querySelector(".search-bar");
let button = document.querySelector(".btn");
let result = document.querySelector(".result");

button.addEventListener("click", async () => {
    let user = input.value.trim();
    if (!user) {
        result.innerHTML = "Please enter a username!";
        return;
    }

    try {
        let response = await fetch(`https://api.github.com/users/${user}`);
        let data = await response.json();

        if (data.message === "Not Found") {
            result.innerHTML = "User not found!";
        } else {
            result.innerHTML =
                `<div class="img-info"><img src="${data.avatar_url}" width="150"><p><b>${data.name || data.login}</b></p>  </div><br>
                 <div class="user-info">   
                 Followers: ${data.followers}<br>
                 Public Repos: ${data.public_repos}<br>
                 Bio: ${data.bio || "Not Available"}<br>
                 Contact: ${data.email || "Not Available"}<br>
                 <a href="${data.html_url}" target="_blank">Visit Profile</a></div>`
        }
    } catch (error) {
        result.innerHTML = "Something went wrong :(";
        console.error(error);
    }
});