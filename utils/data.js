const getValueByName = (name, defaultValue = null) => {
  let els = document.getElementsByName(name);
  for (let el of els) {
    if (el.checked) {
      return el.value;
    }
  }
  return defaultValue;
};

const fetchData = async (p) => {
  try {
    let res = await fetch("../assets/data/" + p);
    let data = await res.json();
    return data;
  } catch (error) {
    console.log(error);
  }
};
