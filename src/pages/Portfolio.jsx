export default function Portfolio() {
  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-sky-700 mb-6">Portfolio / Projects</h2>

      <div className="mb-8">
        <h3 className="text-xl font-semibold">Terraform on Azure</h3>
        <p>
          Provisioned a secure Virtual Network with public and private subnets on Azure using Terraform.
          Deployed Nginx (public) and PostgreSQL (private) servers to simulate real-world infrastructure.
        </p>
      </div>

      <div className="mb-8">
        <h3 className="text-xl font-semibold">Vulnerability Analysis</h3>
        <p>
          Conducted a vulnerability assessment on a sample web application using tools like Nessus 
          and Zenmap, documented findings, and provided remediation recommendations.
        </p>
      </div>

      <div>
        <h3 className="text-xl font-semibold">Flask on Kubernetes</h3>
        <p>
          Built and deployed a Dockerized Flask app into a Minikube cluster, integrated with CI/CD 
          using GitHub Actions. This demonstrated DevOps and automation skills.
        </p>
      </div>
    </div>
  );
}
