var moobtn = document.getElementById("moo");
var feed = document.getElementsByClassName("feed")[0];

function createPost(profileText, titleText, bodyText, likesCount) {
    var post = document.createElement("div");
    post.className = "post";

    var profile = document.createElement("a");
    profile.href = "#";
    profile.className = "profile post-profile";
    profile.textContent = profileText;

    var title = document.createElement("h3");
    title.className = "post-title";
    title.textContent = titleText;

    var body = document.createElement("p");
    body.className = "post-body";
    body.textContent = bodyText;

    var likesSection = document.createElement("div");
    likesSection.className = "post-likes-section";

    var likeButton = document.createElement("button");
    likeButton.className = "post-like-button";
    likeButton.textContent = "Upmoo";

    var count = likesCount;
    var likes = document.createElement("p");
    likes.className = "post-likes";
    likes.textContent = count;

    likeButton.addEventListener("click", function () {
        count += 1;
        likes.textContent = count;
    });

    likesSection.append(likeButton, likes);
    post.append(profile, title, body, likesSection);

    return post;
}

function Moo(){
    var post = createPost(
        "Hi",
        "This is a post!",
        "I literally moo'd so hard today it was so mooing mooful",
        0
    );
    feed.append(post);
}

moobtn.addEventListener("click", Moo);