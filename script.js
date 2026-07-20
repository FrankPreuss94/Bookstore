let heartIcon = "";

function renderBooksCards() {
    const booksCardsRef = document.getElementById("books_section");
    booksCardsRef.innerHTML = "";
    for (let booksIndex = 0; booksIndex < books.length; booksIndex++) {
        booksCardsRef.innerHTML += booksCardsTemplate(booksIndex);
        renderBookComments(booksIndex);
        renderLikes(booksIndex);
    }
}

function renderLikes(booksIndex) {
    const likesRef = document.getElementById(`likes${booksIndex}`)
    if (books[booksIndex].liked) {
        heartIcon = "heart_filled.png";
    } else {
        heartIcon = "heart_line.png";
    }
    likesRef.innerHTML = likesTemplate(booksIndex);
}

function renderBookComments(booksIndex) {
    const bookCommentsRef = document.getElementById(`comments_table${booksIndex}`);
    bookCommentsRef.innerHTML = "";
    for (let commentsIndex = 0; commentsIndex < books[booksIndex].comments.length; commentsIndex++) {
        bookCommentsRef.innerHTML += bookCommentsTemptlate(commentsIndex, booksIndex);
    }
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
    const newCommentRef = document.getElementById(`new_comment_input${booksIndex}`);
    if (newCommentRef.value != "") {
        const newComment = {
            name: "Guest",
            comment: newCommentRef.value
        }
        books[booksIndex].comments.unshift(newComment);
    }
    renderBookComments(booksIndex);
    newCommentRef.value = "";
}