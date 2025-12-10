class Phone {
  #password;

  constructor(brand, model, password) {
    this.brand = brand;
    this.model = model;
    this.#password = password;
    this.batteryLevel = 100; // Starting value of 100
  }

  makeCall(number) {
    this.batteryLevel -= 5;
    return `Calling ${number}`;
  }

  charge() {
    this.batteryLevel = 100;
    return "Phone fully charged";
  }

  unlock(password) {
    if (password === this.#password) {
      return true;
    }
    return false;
  }
}

class IPhone extends Phone {
  constructor(model, password, numberOfCameras) {
    super("Apple", model, password); // brand is always "Apple"
    this.numberOfCameras = numberOfCameras;
  }

  makeCall(number) {
    this.batteryLevel -= 5;
    // Fellows should use super to call the makeCall method from the Phone class
    return `${super.makeCall(number)} using FaceTime audio`;
  }

  faceTime(name) {
    this.batteryLevel -= 10;
    return `Facetiming ${name}`;
  }
}

// Export for testing
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { Phone, IPhone };
}