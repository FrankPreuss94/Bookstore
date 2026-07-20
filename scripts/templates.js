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

function likesTemplate(booksIndex) {
    return /*html*/`
        <p>${books[booksIndex].likes}</p>
        <button onclick="likeButton(${booksIndex})" class="like_button" id="like_button${booksIndex}"><img src="./assets/icons/${heartIcon}" alt="Like Button"></button>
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