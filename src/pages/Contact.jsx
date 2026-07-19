import { useState } from "react";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import SuccessMessage from "../components/SuccessMessage/SuccessMessage";

function Contact() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    visitDate: "",
    propertyType: "Apartment",
    purpose: "",
    amenities: [],
    message: "",
  });

  const [errors, setErrors] = useState({});

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  }

  const [submitted, setSubmitted] = useState(false);

  function handleCheckboxChange(e) {
    const { value, checked } = e.target;

    if (checked) {
      setFormData({
        ...formData,
        amenities: [...formData.amenities, value],
      });
    } else {
      setFormData({
        ...formData,
        amenities: formData.amenities.filter(
          (item) => item !== value
        ),
      });
    }
  }

  function validateForm() {
    let newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Enter a valid email";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone Number is required";
    } else if (!/^[0-9]{10}$/.test(formData.phone)) {
      newErrors.phone = "Phone number must be 10 digits";
    }

    if (!formData.visitDate) {
      newErrors.visitDate = "Select a visit date";
    }

    if (!formData.purpose) {
      newErrors.purpose = "Please select a purpose";
    }

    if (formData.amenities.length === 0) {
      newErrors.amenities = "Select at least one amenity";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (validateForm()) {
  setSubmitted(true);
}
  }

  function handleReset() {
  setFormData({
    fullName: "",
    email: "",
    phone: "",
    visitDate: "",
    propertyType: "Apartment",
    purpose: "",
    amenities: [],
    message: "",
  });

  setErrors({});
  setSubmitted(false);
}

  return (
    <>
      <Navbar />

      <section className="contact-page">
        <h1>Book a Site Visit</h1>
        <p>
          Fill out the form below and our team will contact you shortly.
        </p>

        {submitted ? (
  <SuccessMessage />
) : (
  <form className="contact-form" onSubmit={handleSubmit}>

          <label>Full Name</label>
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
          />
          {errors.fullName && (
            <p className="error">{errors.fullName}</p>
          )}

          <label>Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
          {errors.email && (
            <p className="error">{errors.email}</p>
          )}

          <label>Phone Number</label>
          <input
            type="text"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
          />
          {errors.phone && (
            <p className="error">{errors.phone}</p>
          )}

          <label>Preferred Visit Date</label>
          <input
            type="date"
            name="visitDate"
            value={formData.visitDate}
            onChange={handleChange}
          />
          {errors.visitDate && (
            <p className="error">{errors.visitDate}</p>
          )}

          <label>Property Type</label>
          <select
            name="propertyType"
            value={formData.propertyType}
            onChange={handleChange}
          >
            <option>Apartment</option>
            <option>Villa</option>
            <option>Plot</option>
            <option>Commercial</option>
          </select>

          <label>Purpose</label>

          <div className="radio-group">
            <label>
              <input
                type="radio"
                name="purpose"
                value="Buy"
                checked={formData.purpose === "Buy"}
                onChange={handleChange}
              />
              Buy
            </label>

            <label>
              <input
                type="radio"
                name="purpose"
                value="Rent"
                checked={formData.purpose === "Rent"}
                onChange={handleChange}
              />
              Rent
            </label>

            <label>
              <input
                type="radio"
                name="purpose"
                value="Lease"
                checked={formData.purpose === "Lease"}
                onChange={handleChange}
              />
              Lease
            </label>
          </div>

          {errors.purpose && (
            <p className="error">{errors.purpose}</p>
          )}

          <label>Amenities Interested In</label>

          <div className="checkbox-group">
            <label>
              <input
                type="checkbox"
                value="Parking"
                checked={formData.amenities.includes("Parking")}
                onChange={handleCheckboxChange}
              />
              Parking
            </label>

            <label>
              <input
                type="checkbox"
                value="Swimming Pool"
                checked={formData.amenities.includes("Swimming Pool")}
                onChange={handleCheckboxChange}
              />
              Swimming Pool
            </label>

            <label>
              <input
                type="checkbox"
                value="Gym"
                checked={formData.amenities.includes("Gym")}
                onChange={handleCheckboxChange}
              />
              Gym
            </label>

            <label>
              <input
                type="checkbox"
                value="Garden"
                checked={formData.amenities.includes("Garden")}
                onChange={handleCheckboxChange}
              />
              Garden
            </label>
          </div>

          {errors.amenities && (
            <p className="error">{errors.amenities}</p>
          )}

          <label>Message</label>

          <textarea
            rows="5"
            name="message"
            value={formData.message}
            onChange={handleChange}
          ></textarea>

          {errors.message && (
            <p className="error">{errors.message}</p>
          )}

          <div className="buttons">
            <button type="submit">Submit</button>
            <button type="button" onClick={handleReset}>
  Reset
</button>
          </div>

       </form>
)}
      </section>

      <Footer />
    </>
  );
}

export default Contact;