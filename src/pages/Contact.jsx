export default function Contact() {
  return (
    <div className="p-8 max-w-xl mx-auto">
      <h2 className="text-3xl font-bold text-sky-700 mb-6">Contact Me</h2>
      <p className="mb-4">
        Have a project in mind or want to collaborate? Fill out the form below or send me an email directly at 
        <a href="mailto:ayoade705@gmail.com" className="text-sky-600"> ayoade705@gmail.com</a>.
      </p>

      <form
        action="https://formspree.io/f/mldwaaag"
        method="POST"
        className="space-y-4"
      >
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          required
          className="w-full border border-slate-300 p-2 rounded"
        />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          required
          className="w-full border border-slate-300 p-2 rounded"
        />
        <textarea
          name="message"
          placeholder="Your Message"
          required
          rows="5"
          className="w-full border border-slate-300 p-2 rounded"
        />
        <button
          type="submit"
          className="bg-sky-600 text-white px-4 py-2 rounded hover:bg-sky-700"
        >
          Send Message
        </button>
      </form>
    </div>
  );
}
