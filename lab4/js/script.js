$(document).ready(function () {
  let booksJSON = [];

  // Load XML
  $.ajax({
    url: "books.xml",
    dataType: "xml",
    success: function (xml) {
      $(xml)
        .find("book")
        .each(function () {
          let book = {
            title: $(this).find("title").text(),
            author: $(this).find("author").text(),
            genre: $(this).find("genre").text(),
            price: parseFloat($(this).find("price").text()),
            publish_date: $(this).find("publish_date").text(),
          };
          booksJSON.push(book);
        });

      populateFilters();
      displayBooks(booksJSON);
    },
  });

  function populateFilters() {
    let genres = [...new Set(booksJSON.map((book) => book.genre))];
    let authors = [...new Set(booksJSON.map((book) => book.author))];

    genres.forEach((g) => {
      $("#genreFilter").append(`<option value="${g}">${g}</option>`);
    });

    authors.forEach((a) => {
      $("#authorFilter").append(`<option value="${a}">${a}</option>`);
    });
  }

  function displayBooks(data) {
    let tbody = $("#bookTable tbody");
    tbody.empty();

    data.forEach((book) => {
      tbody.append(`
                <tr>
                    <td>${book.title}</td>
                    <td>${book.author}</td>
                    <td>${book.genre}</td>
                    <td>$${book.price.toFixed(2)}</td>
                    <td>${book.publish_date}</td>
                </tr>
            `);
    });
  }

  $("#genreFilter, #authorFilter, #minPrice, #maxPrice").on(
    "change keyup",
    function () {
      let selectedGenre = $("#genreFilter").val();
      let selectedAuthor = $("#authorFilter").val();
      let minPrice = parseFloat($("#minPrice").val()) || 0;
      let maxPrice = parseFloat($("#maxPrice").val()) || Infinity;

      let filteredBooks = booksJSON.filter((book) => {
        return (
          (selectedGenre === "" || book.genre === selectedGenre) &&
          (selectedAuthor === "" || book.author === selectedAuthor) &&
          book.price >= minPrice &&
          book.price <= maxPrice
        );
      });

      displayBooks(filteredBooks);
    },
  );
});
