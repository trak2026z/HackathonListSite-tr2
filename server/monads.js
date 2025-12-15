class Maybe {
  static just(a) {
    return new Just(a);
  }
  static nothing() {
    return new Nothing();
  }
  static fromNullable(a) {
    return a !== null && a !== undefined ? Maybe.just(a) : Maybe.nothing();
  }
  static of(a) {
    return Maybe.just(a);
  }
}

class Just extends Maybe {
  constructor(value) {
    super();
    this._value = value;
  }
  get value() {
    return this._value;
  }
  map(f) {
    return Maybe.fromNullable(f(this._value));
  }
  getOrElse() {
    return this._value;
  }
  isJust() {
    return true;
  }
  isNothing() {
    return false;
  }
}

class Nothing extends Maybe {
  map(f) {
    return this;
  }
  get value() {
    throw new TypeError("Nie można pobrać wartości!");
  }
  getOrElse(other) {
    return other;
  }
  isJust() {
    return false;
  }
  isNothing() {
    return true;
  }
}

module.exports = { Maybe };
