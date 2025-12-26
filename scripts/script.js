const moreInfoBtn = document.getElementById("more-info-btn");

const handleClickMoreInfoBtn = () => {
  window.location.replace("pages/place.html");
};
moreInfoBtn.addEventListener("click", handleClickMoreInfoBtn);
