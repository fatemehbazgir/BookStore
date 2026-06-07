const searchBooks = (books, search) => {
  if (!search) return books;

  const searchedBooks = books.filter((book) => {
    return (
      book.title.includes(search) ||
      book.author.includes(search) ||
      book.category.includes(search)
    );
  });

  return searchedBooks;
};

const filterBooks = (books, category) => {
  if (!category) return books;
  const filteredBooks = books.filter((book) => book.category === category);
  return filteredBooks;
};

const createQueryObject = (currentQuery, newQuery) => {
  if (newQuery.category === "همه") {
    const { category, ...rest } = currentQuery;
    return rest;
  }
  if (newQuery.search === "") {
    const { search, ...rest } = currentQuery;
    return rest;
  }
  return {
    ...currentQuery,
    ...newQuery,
  };
};

const sumBooks = (books) => {
  const itemsCounter = books.reduce((acc, cur) => acc + cur.quantity, 0);
  const total = books.reduce((acc, cur) => acc + cur.price * cur.quantity, 0);

  return { itemsCounter, total };
};

const bookQuantity = (state, id) => {
  const index = state.selectedItems.findIndex((item) => item.id === id);
  if (index === -1) {
    return 0;
  } else {
    return state.selectedItems[index].quantity;
  }
};
export { searchBooks, filterBooks, createQueryObject, sumBooks, bookQuantity };
