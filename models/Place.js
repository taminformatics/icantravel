class Place {
  constructor(id, name, img) {
    this.id = id;
    this.name = name;
    this.img = img;
  }

  static dataPath = "places.json";
  static imgBasePath = "../assets/img/";

  static createObject(place) {
    return new Place(place.id, place.name, place.img);
  }

  createItemEl() {
    let newDiv = document.createElement("div");
    newDiv.classList.add("place-item");
    newDiv.innerHTML = `
      <img src="${Place.imgBasePath + this.img}" alt="${this.name}" />
      <p>${this.name}</p>
    `;
    return newDiv;
  }

  createOptionEl() {
    let newOption = document.createElement("option");
    newOption.value = this.id;
    newOption.innerHTML = this.name;
    return newOption;
  }

  setImage(imgEl) {
    imgEl.src = Place.imgBasePath + this.img;
    imgEl.alt = this.name;
  }
}
