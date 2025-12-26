const getFromStore = (key) => {
  return JSON.parse(localStorage.getItem(key)) || [];
};

const addToStore = (key, newItem) => {
  let items = getFromStore(key);
  items.push(newItem);
  localStorage.setItem(key, JSON.stringify(items));
};

