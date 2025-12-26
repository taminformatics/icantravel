const nameInputEl = document.getElementById("name-input");
const phoneInputEl = document.getElementById("phone-input");
const emailInputEl = document.getElementById("email-input");
const tourSelectEl = document.getElementById("tour-select");
const serviceImageEl = document.getElementById("service-image");
const serviceFormEl = document.getElementById("service-form");

const showService = async () => {
  try {
    let places = await fetchData(Place.dataPath);
    for (let place of places) {
      let placeObj = Place.createObject(place);
      let tourOptionEl = placeObj.createOptionEl();
      tourSelectEl.appendChild(tourOptionEl);
    }
    let defaultPlace = places[0];
    let defaultPlaceObj = Place.createObject(defaultPlace);
    defaultPlaceObj.setImage(serviceImageEl);
  } catch (error) {
    console.log(error);
  }
};
showService();

const handleChangeTourSelect = async () => {
  try {
    let places = await fetchData(Place.dataPath);
    let placeId = tourSelectEl.value;
    let place = places.find((item) => item.id === placeId);
    let placeObj = Place.createObject(place);
    placeObj.setImage(serviceImageEl);
  } catch (error) {
    console.log(error);
  }
};
tourSelectEl.addEventListener("change", handleChangeTourSelect);

const handleSubmit = (e) => {
  e.preventDefault();
  let name = nameInputEl.value.trim();
  let phone = phoneInputEl.value.trim();
  let email = emailInputEl.value;
  let tour = tourSelectEl.value;
  let mode = getValueByName("mode");
  let time = getValueByName("time");
  let service = new Service(name, phone, email, tour, mode, time);
  if (service.validate()) {
    service.submit();
    nameInputEl.value = "";
    phoneInputEl.value = "";
    emailInputEl.value = "";
  }
};
serviceFormEl.addEventListener("submit", handleSubmit);
