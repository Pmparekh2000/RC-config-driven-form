import React from "react";
import { COMPONENT_MAPPING } from "../utils/componentMapping";

const FormField = ({ field, onChange }) => {
  const Component = COMPONENT_MAPPING[field?.component];
  if (Component) {
    return (
      <React.Fragment>
        <Component
          {...field}
          onChange={(value) => onChange(field.name, value)}
        />
        {field?.error && <p style={{ color: "red" }}>{field.error}</p>}
      </React.Fragment>
    );
  }
  return <div></div>;
};

export default FormField;
