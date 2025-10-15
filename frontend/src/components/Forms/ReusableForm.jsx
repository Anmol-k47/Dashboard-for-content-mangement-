import React, { useState } from "react";

/**
 * ReusableForm
 * @param {Array} fields - Array of field objects: { name, label, type, required }
 * @param {Function} onSubmit - Function to call with form data on submit
 * @param {String} submitLabel - Button label
 */
const ReusableForm = ({ fields, onSubmit, submitLabel = "Submit" }) => {
  const [formData, setFormData] = useState(() =>
    fields.reduce((acc, field) => ({ ...acc, [field.name]: "" }), {})
  );
  const [touched, setTouched] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setTouched((prev) => ({ ...prev, [name]: true }));
  };

  const isValid = fields.every(
    (field) => !field.required || formData[field.name].trim() !== ""
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isValid) onSubmit(formData);
  };

  return (
    <form className="reusable-form" onSubmit={handleSubmit}>
      {fields.map((field) => (
        <div key={field.name} className="form-group">
          <label htmlFor={field.name}>
            {field.label}
            {field.required && <span className="required">*</span>}
          </label>
          {field.type === "select" ? (
            <select
              id={field.name}
              name={field.name}
              value={formData[field.name]}
              onChange={handleChange}
              required={field.required}
              className={
                field.required &&
                touched[field.name] &&
                !formData[field.name].trim()
                  ? "invalid"
                  : ""
              }
            >
              <option value="" disabled>
                Select {field.label}
              </option>
              {field.options &&
                field.options.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
            </select>
          ) : (
            <input
              id={field.name}
              name={field.name}
              type={field.type || "text"}
              value={formData[field.name]}
              onChange={handleChange}
              required={field.required}
              className={
                field.required &&
                touched[field.name] &&
                !formData[field.name].trim()
                  ? "invalid"
                  : ""
              }
            />
          )}
        </div>
      ))}
      <button type="submit" disabled={!isValid}>
        {submitLabel}
      </button>
    </form>
  );
};

export default ReusableForm;
