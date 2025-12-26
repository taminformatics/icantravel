const placeListEl = document.getElementById("place-list");

const showPlaceList = async () => {
  try {
    let places = await fetchData(Place.dataPath);
    for (let place of places) {
      let placeObj = Place.createObject(place);
      let placeItemEl = placeObj.createItemEl();
      placeListEl.appendChild(placeItemEl);
    }
  } catch (error) {
    console.log(error);
  }
};
showPlaceList();
