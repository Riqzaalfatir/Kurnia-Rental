import { useState } from "react";

const ContactForm = () => {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
    services: [] as string[],
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleCheckbox = (service: string) => {
    setForm((prev) => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter((s) => s !== service)
        : [...prev.services, service],
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(form); 
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-xl mx-auto bg-white p-8 rounded-xl shadow"
    >
      <h2 className="text-xl font-semibold mb-4">Hubungi Kami</h2>

      <div className="grid grid-cols-2 gap-4">
        <input
          name="firstName"
          placeholder="Nama Depan"
          onChange={handleChange}
          className="input border-slate-200 border-2 py-2 p-2 rounded-lg text-sm mb-3"
        />
        <input
          name="lastName"
          placeholder="Nama Belakang"
          onChange={handleChange}
          className="input  border-slate-200 border-2 py-2 p-2 rounded-lg text-sm mb-3"
        />
      </div>

      <input
        name="email"
        placeholder="anda@gmail.com"
        onChange={handleChange}
        className="input  border-slate-200 border-2 py-2 p-2 rounded-lg text-sm mr-5 w-full mb-4"
      />

      <input
        name="phone"
        placeholder="+62 812-xxxx-xxxx"
        onChange={handleChange}
        className="input  border-slate-200 border-2 py-2 p-2 rounded-lg text-sm w-full mb-4"
      />

       <div className="grid grid-cols-2 gap-4">
        <input
          name="firstName"
          placeholder="Type Armada"
          onChange={handleChange}
          className="input border-slate-200 border-2 py-2 p-2 rounded-lg text-sm mb-3"
        />
        <input
          name="lastName"
          placeholder="Warna Armada"
          onChange={handleChange}
          className="input  border-slate-200 border-2 py-2 p-2 rounded-lg text-sm mb-3"
        />
      </div>

      <textarea
        name="message"
        placeholder="Pesan Tambahan"
        rows={4}
        onChange={handleChange}
        className="input mt-4 border-slate-200 border-2 py-2 p-2 rounded-lg text-sm  w-full"
      />

      <div className="mt-6">
        <p className="text-sm font-medium mb-2">Services</p>
        <div className="grid grid-cols-2 gap-2 text-sm">
          {[
            "Sewa Mobil Harian",
            "Sewa Mobil Bulanan",
            "Dengan Sopir",
            "Lepas Kunci",
          ].map((service) => (
            <label key={service} className="flex items-center gap-2">
              <input
                type="checkbox"
                onChange={() => handleCheckbox(service)}
              />
              {service}
            </label>
          ))}
        </div>
      </div>

      <button
        type="submit"
        className="mt-6 w-full bg-blue-800 text-white py-3 rounded-lg"
      >
        Kirim Pesan
      </button>
    </form>
  );
};

export default ContactForm;
