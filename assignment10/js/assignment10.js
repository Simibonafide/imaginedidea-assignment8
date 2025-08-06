let favourite_book = {
    title: "New Count",

    author: "Ngozi Adichie",

    year: "2025",

    genres: {
        genre1: "Fiction",
        genre2: "Graphic Novel",
    },

    ratings: {
        goodreads: "5 stars",
        LibraryThing: "4 stars",
        LoveReading: "3 stars",
    }
}

console.log(favourite_book.genres.genre1)

console.log(favourite_book.ratings.LibraryThing)

favourite_book.language = "English"
console.log(favourite_book.language)

delete favourite_book.year