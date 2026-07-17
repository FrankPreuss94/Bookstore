function renderBooksCards() {
    let booksCardsRef = document.getElementById("books_section");
    booksCardsRef.innerHTML = "";
    for (let booksIndex = 0; booksIndex < books.length; booksIndex++) {
        booksCardsRef.innerHTML += booksCardsTemplate(booksIndex);
        renderBookComments(booksIndex);
        renderLikes(booksIndex);
    }
}

function renderBookComments(booksIndex) {
    let bookCommentsRef = document.getElementById(`comments_table${booksIndex}`);
    bookCommentsRef.innerHTML = "";
    for (let commentsIndex = 0; commentsIndex < books[booksIndex].comments.length; commentsIndex++) {
        bookCommentsRef.innerHTML += bookCommentsTemptlate(commentsIndex, booksIndex);
    }
}

function renderLikes(booksIndex) {
    let likesRef = document.getElementById(`likes${booksIndex}`)
    let heartIcon = "";
    if (books[booksIndex].liked) {
        heartIcon = "heart_filled.png";
    } else {
        heartIcon = "heart_line.png";
    }
    likesRef.innerHTML = /*html*/`
        <p>${books[booksIndex].likes}</p>
        <button onclick="likeButton(${booksIndex})" class="like_button" id="like_button${booksIndex}"><img src="./assets/icons/${heartIcon}" alt="Like Button"></button>
    `
}

function likeButton(booksIndex) {
    if (books[booksIndex].liked) {
        books[booksIndex].liked = false;
        books[booksIndex].likes = books[booksIndex].likes - 1;
    } else {
        books[booksIndex].liked = true;
        books[booksIndex].likes = books[booksIndex].likes + 1;
    }
    renderLikes(booksIndex);
}

function addNewComment(booksIndex) {
    let newCommentRef = document.getElementById(`new_comment_input${booksIndex}`);
    if (newCommentRef.value != "") {
        let newComment = {
            name: "Guest",
            comment: newCommentRef.value
        }
        books[booksIndex].comments.unshift(newComment);
    }
    renderBookComments(booksIndex);
    newCommentRef.value = "";
}

function booksCardsTemplate(booksIndex) {
    return /*html*/`
        <div class="bookcard">
            <div class="bookcard_header">
                <h3>${books[booksIndex].name}</h3>
            </div>
            <div class="bookcard_img">
                <img src="${books[booksIndex].img}" alt="Bookcover of ${books[booksIndex].name}">
            </div>
            <div class="bookcard_infos">
                <div class="price_tag">
                    <h4>${books[booksIndex].price} €</h4>
                    <div class="likes" id="likes${booksIndex}" >    
                    </div>
                </div>
                <div class="info_table">
                    <table>
                        <tr>
                            <th>Author</th>
                            <td>${books[booksIndex].author}</td>
                        </tr>
                        <tr>
                            <th>Erscheinungsjahr</th>
                            <td>${books[booksIndex].publishedYear}</td>
                        </tr>
                        <tr>
                            <th>Genre</th>
                            <td>${books[booksIndex].genre}</td>
                        </tr>
                    </table>
                </div>
            </div>
            <div class="bookcards_comments">
                <h4>Kommentare:</h4>
                <div class="table_wrapper" id="comments_table${booksIndex}">
                </div>
            </div>
            <div class="comment_input">
                <input id="new_comment_input${booksIndex}" type="text" placeholder="dein Kommentar">
                <button onclick="addNewComment(${booksIndex})" class="send_comment_button"><img src="./assets/icons/send_comment.png" alt="send comment"></button>
            </div>
        </div>
    `
}

function bookCommentsTemptlate(commentsIndex, booksIndex) {
    return /*html*/`
            <table class="comments_table">
                <tr>
                    <th>${books[booksIndex].comments[commentsIndex].name}</th>
                    <td>${books[booksIndex].comments[commentsIndex].comment}</td>
                </tr>
            </table>
    `
}