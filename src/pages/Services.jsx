export default function Services() {
  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-sky-700 mb-6">Our Services</h2>
      <ul className="space-y-6">
        <li>
          <h3 className="text-xl font-semibold">☁️ Cloud Solutions</h3>
          <p>
            We design and deploy scalable cloud infrastructure using Microsoft Azure and Terraform.
            From provisioning networks to deploying applications, we ensure security and efficiency.
          </p>
        </li>
        <li>
          <h3 className="text-xl font-semibold">🔐 Cybersecurity</h3>
          <p>
            We perform vulnerability analysis, system hardening, and awareness training to help
            organizations stay secure against threats.
          </p>
        </li>
        <li>
          <h3 className="text-xl font-semibold">🖥️ IT Support</h3>
          <p>
            From troubleshooting hardware/software issues to building support systems,
            we provide reliable IT support for individuals and businesses.
          </p>
        </li>
        <li>
          <h3 className="text-xl font-semibold">📚 Training & Mentorship</h3>
          <p>
            We provide guidance and training for students and professionals who want to 
            build careers in Cloud, IT, and Cybersecurity.
          </p>
        </li>
      </ul>
    </div>
  );
}
