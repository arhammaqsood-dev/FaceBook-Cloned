let postContainer = document.querySelector("#post-container")
console.log(postContainer)



const stories = [
    {
        fullName: "Ali Khan",
        profilePic: "https://randomuser.me/api/portraits/men/1.jpg",
        storyFile: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=400&h=700", // Barber
    },
    {
        fullName: "Ahmed Raza",
        profilePic: "https://randomuser.me/api/portraits/men/2.jpg",
        storyFile: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=400&h=700", // Haircut
    },
    {
        fullName: "Usman Tariq",
        profilePic: "https://randomuser.me/api/portraits/men/3.jpg",
        storyFile: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=400&h=700", // Style
    },
    {
        fullName: "Zain Ali",
        profilePic: "https://randomuser.me/api/portraits/men/4.jpg",
        storyFile: "https://images.unsplash.com/photo-1519415943484-9fa1873496d4?auto=format&fit=crop&w=400&h=700", // Beard
    },
    {
        fullName: "Hassan Ahmed",
        profilePic: "https://randomuser.me/api/portraits/men/5.jpg",
        storyFile: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=400&h=700", // Salon
    },
    {
        fullName: "Ayesha Khan",
        profilePic: "https://randomuser.me/api/portraits/women/6.jpg",
        storyFile: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=400&h=700",
    },
    {
        fullName: "Sara Malik",
        profilePic: "https://randomuser.me/api/portraits/women/7.jpg",
        storyFile: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=400&h=700",
    },
    {
        fullName: "Fatima Noor",
        profilePic: "https://randomuser.me/api/portraits/women/8.jpg",
        storyFile: "https://images.unsplash.com/photo-1491349174775-aaafddd81942?auto=format&fit=crop&w=400&h=700",
    },
    {
        fullName: "Bilal Shah",
        profilePic: "https://randomuser.me/api/portraits/men/9.jpg",
        storyFile: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=400&h=700",
    },
    {
        fullName: "Danish Ali",
        profilePic: "https://randomuser.me/api/portraits/men/10.jpg",
        storyFile: "https://images.unsplash.com/photo-1502720705749-3c3c43f7c5d1?auto=format&fit=crop&w=400&h=700",
    }
];



const storyContainer = document.getElementById("story-container");

const createStoryHTML = () => {
    for (let i = 0; i < stories.length; i++) {
        const story = stories[i];
        const storyHTML = ` <div class="story"
                            style="background-image: url(${story.storyFile});">

                            <div class="profile-pic">
                                <img src="${story.profilePic}"
                                    alt="">
                            </div>

                            <div class="story-content">
                                <p>${story.fullName}</p>
                            </div>
                        </div>`;

        storyContainer.innerHTML += storyHTML;
    }
};

const createStoryHTMLThroughMap = () => {
    const returnedArr = stories.map((story, index) => {
        return ` <div class="story"
                            style="background-image: url(${story.storyFile});">
                            <div class="profile-pic">
                                <img src="${story.profilePic}"
                                    alt="">
                            </div>
                            <div class="story-content">
                                <p>${index + 1}: ${story.fullName}</p>
                            </div>
                        </div>`;
    });

    storyContainer.innerHTML = returnedArr.join("");
};


createStoryHTMLThroughMap();


let text = "Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugit unde ad mollitia neque quod nemo quisquam, blanditiis nulla facilis dignissimos error ipsam atque amet nobis ullam illum dicta in. Culpa? Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ducimus, vero velit, illo culpa asperiores sapiente deleniti nisi cum, alias reiciendis quidem. Error quo impedit nisi perferendis earum omnis, explicabo itaque! Dolores, ipsum. Ratione quas impedit asperiores nesciunt iusto suscipit, magnam accusamus totam ipsam voluptatum aspernatur, quae officia modi tenetur, officiis ducimus magni eum quibusdam repellat nihil. Dignissimos quibusdam autem, corporis maxime repudiandae cumque quod temporibus veniam nihil, blanditiis neque fugiat?";


let expandElem = document.getElementById("expand")
let para = document.getElementById("para")

function expand() {
    console.log(expandElem.innerText)

    if (expandElem.innerText == "see more") {
        para.innerHTML = text
        expandElem.innerText = "see less"

    } else {
        para.innerText = text.slice(0, 200)
        expandElem.innerText = "see more"
    }

}