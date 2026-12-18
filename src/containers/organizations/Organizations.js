import React from "react";
import "./Organizations.css";
import OrganizationList from "../../components/organizationList/OrganizationList";
import OrganizationsData from "../../shared/opensource/organizations.json";

export default function Organizations() {
  return (
    <section className="orgs-section" id="organizations">
      <div className="orgs-header">
        <h2 className="orgs-title">Ecosystem & communities</h2>
        <span className="orgs-count tabular">
          {OrganizationsData.data.length} organizations
        </span>
      </div>
      <OrganizationList logos={OrganizationsData.data} />
    </section>
  );
}
