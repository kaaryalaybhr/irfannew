import React, { useState } from "react";

function RegistrationForm() {
  const [registrationData, setRegistrationData] = useState({});

  const handlePageSubmit = (pageData) => {
    setRegistrationData({ ...registrationData, ...pageData });
  };

  const handleFormSubmit = () => {
    // Call POST API with registrationData
  };

  return (
    <div>
      <PageOne onSubmit={handlePageSubmit} />
      <PageTwo onSubmit={handlePageSubmit} />
      <PageThree onSubmit={handlePageSubmit} />
      <button onClick={handleFormSubmit}>Submit</button>
    </div>
  );
}

export function PageOne({ onSubmit }) {
  const [formData, setFormData] = useState({});

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit(formData);
  };

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="firstName" type="text" onChange={handleInputChange} />
      <input name="lastName" type="text" onChange={handleInputChange} />
      <button type="submit">Next</button>
    </form>
  );
}

export function PageTwo({ onSubmit }) {
  const [formData, setFormData] = useState({});
  const handleSubmit = (event) => {
      event.preventDefault();
      onSubmit(formData);
  };
  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
  };
    return (
    <form onSubmit={handleSubmit}>
      <input name="firstName" type="text" onChange={handleInputChange} />
      <input name="lastName" type="text" onChange={handleInputChange} />
      <button type="submit">Next</button>
    </form>
    );
  }

  function PageThree({ onSubmit }) {
    const [formData, setFormData] = useState({});
  
    const handleSubmit = (event) => {
      event.preventDefault();
      onSubmit(formData);
    };
  
    const handleInputChange = (event) => {
      const { name, value } = event.target;
      setFormData({ ...formData, [name]: value });
    };
  
    return (
      <form onSubmit={handleSubmit}>
        <input name="firstName" type="text" onChange={handleInputChange} />
        <input name="lastName" type="text" onChange={handleInputChange} />
        <button type="submit">Next</button>
      </form>
    );
  }

// PageTwo and PageThree components would be similar to PageOne
