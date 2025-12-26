class Service {
  constructor(name, phone, email, tour, mode, time) {
    this.name = name;
    this.phone = phone;
    this.email = email;
    this.tour = tour;
    this.mode = mode;
    this.time = time;
  }

  static key = "services";

  validate() {
    if (!(this.name && this.phone && this.email && this.mode && this.time)) {
      alert("Vui lòng điền đầy đủ các trường!");
      return false;
    }
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regex.test(this.email)) {
      alert("Vui lòng nhập email hợp lệ!");
      return false;
    }
    return true;
  }

  submit() {
    addToStore(Service.key, this);
    alert("Đăng ký thành công!");
  }
}
