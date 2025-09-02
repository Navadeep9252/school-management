import { useForm } from "react-hook-form";
import Link from "next/link";

export default function AddSchool() {
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("email_id", data.email_id);
    formData.append("address", data.address);
    formData.append("city", data.city);
    formData.append("state", data.state);
    formData.append("contact", data.contact);
    formData.append("image", data.image[0]);

    try {
      const res = await fetch("/api/addSchool", {
        method: "POST",
        body: formData,
      });

      const result = await res.json();
      if (res.ok) {
        alert("✅ School added successfully!");
        reset();
      } else {
        alert("❌ " + (result.error || "Failed to add school"));
      }
    } catch (err) {
      console.error("Fetch error:", err);
      alert("❌ Something went wrong");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white shadow-2xl rounded-2xl w-full max-w-lg p-8">
        <h1 className="text-3xl font-bold text-center text-black mb-8">
          🏫 Add a New School
        </h1>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Name */}
          <div className="bg-gray-100 p-4 rounded-xl shadow-inner">
            <label className="block text-black font-semibold mb-2">School Name</label>
            <input
              {...register("name", { required: true })}
              placeholder="Enter school name"
              className={`w-full p-3 rounded-lg border ${
                errors.name ? "border-red-500" : "border-gray-300"
              } focus:outline-none focus:ring-2 focus:ring-black text-black`}
            />
          </div>

          {/* Email */}
          <div className="bg-gray-100 p-4 rounded-xl shadow-inner">
            <label className="block text-black font-semibold mb-2">Email</label>
            <input
              {...register("email_id", { required: true })}
              type="email"
              placeholder="Enter email"
              className={`w-full p-3 rounded-lg border ${
                errors.email_id ? "border-red-500" : "border-gray-300"
              } focus:outline-none focus:ring-2 focus:ring-black text-black`}
            />
          </div>

          {/* Address */}
          <div className="bg-gray-100 p-4 rounded-xl shadow-inner">
            <label className="block text-black font-semibold mb-2">Address</label>
            <input
              {...register("address", { required: true })}
              placeholder="Enter address"
              className={`w-full p-3 rounded-lg border ${
                errors.address ? "border-red-500" : "border-gray-300"
              } focus:outline-none focus:ring-2 focus:ring-black text-black`}
            />
          </div>

          {/* City & State */}
          <div className="flex gap-4">
            <div className="bg-gray-100 p-4 rounded-xl shadow-inner flex-1">
              <label className="block text-black font-semibold mb-2">City</label>
              <input
                {...register("city", { required: true })}
                placeholder="Enter city"
                className={`w-full p-3 rounded-lg border ${
                  errors.city ? "border-red-500" : "border-gray-300"
                } focus:outline-none focus:ring-2 focus:ring-black text-black`}
              />
            </div>
            <div className="bg-gray-100 p-4 rounded-xl shadow-inner flex-1">
              <label className="block text-black font-semibold mb-2">State</label>
              <input
                {...register("state", { required: true })}
                placeholder="Enter state"
                className={`w-full p-3 rounded-lg border ${
                  errors.state ? "border-red-500" : "border-gray-300"
                } focus:outline-none focus:ring-2 focus:ring-black text-black`}
              />
            </div>
          </div>

          {/* Contact */}
          <div className="bg-gray-100 p-4 rounded-xl shadow-inner">
            <label className="block text-black font-semibold mb-2">Contact</label>
            <input
              {...register("contact", { required: true })}
              type="number"
              placeholder="Enter contact number"
              className={`w-full p-3 rounded-lg border ${
                errors.contact ? "border-red-500" : "border-gray-300"
              } focus:outline-none focus:ring-2 focus:ring-black text-black`}
            />
          </div>

          {/* File Upload */}
          <div className="bg-gray-100 p-4 rounded-xl shadow-inner">
            <label className="block text-black font-semibold mb-2">School Image</label>
            <input
              type="file"
              accept="image/*"
              {...register("image", { required: true })}
              className="w-full text-black"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-black text-white font-bold py-3 rounded-xl hover:bg-gray-900 transition-colors duration-200"
          >
            Submit
          </button>
        </form>

        {/* Back Button */}
        <Link href="/">
          <button className="mt-5 w-full bg-gray-200 text-black font-semibold py-3 rounded-xl hover:bg-gray-300 transition-colors duration-200">
            ⬅ Back to Home
          </button>
        </Link>
      </div>
    </div>
  );
}
