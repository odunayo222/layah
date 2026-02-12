import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ShieldCheck, Lock, Scale } from "lucide-react";
import { motion } from "framer-motion";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import emailjs from "@emailjs/browser";
import toast, { Toaster } from "react-hot-toast";

export default function CryptoLLCForm() {
  const navigate = useNavigate();

  const initialMember = {
    fullName: "",
    address: "",
    ownership: "",
    email: "",
    phone: "",
  };

  const initialState = {
    fullName: "",
    email: "",
    phone: "",
    address: "",
    country: "",
    nationality: "",
    llcType: "",
    members: [initialMember],
    llcName: "",
    backupNames: ["", ""],
    stateOfFormation: "Wyoming",
    management: "Member-Managed",
    businessPurpose: "",
    useRegisteredAgent: "",
    agentName: "",
    agentAddress: "",
    hasSSN: "",
    responsiblePartyName: "",
    responsiblePartyAddress: "",
    finalConfirmation: false,
  };

  const [formData, setFormData] = useState(initialState);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleMemberChange = (index, field, value) => {
    const updatedMembers = [...formData.members];
    updatedMembers[index] = {
      ...updatedMembers[index],
      [field]: value,
    };
    setFormData({ ...formData, members: updatedMembers });
  };

  const addMember = () => {
    setFormData({
      ...formData,
      members: [...formData.members, initialMember],
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    const loadingToast = toast.loading("Sending form...");

    try {
      await emailjs.send(
        "service_puo56z9",
        "template_8q3w4n7",
        {
          ...formData,
          members: formData.members
            .map(
              (m, i) =>
                `Member ${i + 1}
Name: ${m.fullName}
Address: ${m.address}
Ownership: ${m.ownership}%
Email: ${m.email}
Phone: ${m.phone}`
            )
            .join("\n\n"),
        },
        "wCHsRKKjnGEK0gkwq"
      );

      toast.dismiss(loadingToast);
      toast.success("Form submitted successfully!");
      setFormData(initialState);
    } catch (err) {
      toast.dismiss(loadingToast);
      toast.error("Failed to send form.");
      console.error(err);
    }

    setIsSubmitting(false);
  };

  const whyWyomingCards = [
    {
      title: "Discretion & Privacy",
      text: "Wyoming does not publicly disclose LLC member or manager names.",
      icon: <Lock size={26} />,
    },
    {
      title: "Advanced Asset Protection",
      text: "Charging order protections limit creditor remedies.",
      icon: <ShieldCheck size={26} />,
    },
    {
      title: "Legal Recognition of Digital Assets",
      text: "Wyoming law explicitly recognizes digital assets as property.",
      icon: <Scale size={26} />,
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 px-6 py-16">
      <Toaster position="top-right" />

      <button
        onClick={() => navigate("/")}
        className="mb-12 px-5 py-2 border border-slate-700 hover:border-emerald-500 hover:text-emerald-400 rounded-md text-sm"
      >
        ← Back to Home
      </button>

      {/* HEADER */}
      <div className="max-w-4xl mx-auto text-center mb-24">
        <h1 className="text-5xl font-semibold mb-6">
          Wyoming Digital Asset LLC
        </h1>
        <h2 className="text-xl uppercase tracking-widest text-emerald-500 mb-6">
          Private Structuring for Cryptocurrency Holders
        </h2>
        <p className="text-slate-400">
          Layah Heilpern Group
        </p>
      </div>
      {/* ================= WHY WYOMING ================= */}

      <div className="max-w-6xl mx-auto mb-24">
        <h2 className="text-center text-3xl font-semibold mb-16">
          Why Wyoming
        </h2>

        <div className="grid md:grid-cols-3 gap-10">
          {whyWyomingCards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-8 hover:border-emerald-500 transition"
            >
              <div className="mb-6 text-emerald-500">
                {card.icon}
              </div>

              <h3 className="text-xl font-semibold mb-4">
                {card.title}
              </h3>

              <p className="text-slate-400 leading-relaxed">
                {card.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ================= PRIVATE LLC FORMATION ================= */}

      <div className="max-w-4xl mx-auto text-center mb-24">
        <h2 className="text-3xl font-semibold mb-8">
          Private LLC Formation
        </h2>

        <p className="text-slate-300 mb-6">
          Layah Heilpern Group provides structured, discreet Wyoming LLC formation tailored specifically for cryptocurrency holders seeking proper legal separation and long-term positioning.
        </p>

        <p className="italic text-slate-500">
          This is not a template filing service.
        </p>
        <p className="italic text-slate-500 mt-2">
          It is a structured formation process designed for digital wealth.
        </p>
      </div>

      {/* ================= WHAT IS INCLUDED ================= */}

      <div className="max-w-6xl mx-auto mb-32 px-4">
  <h2 className="text-3xl font-semibold text-center mb-16 text-emerald-500">
    What Is Included
  </h2>

  <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-8">
    {[
      "Wyoming LLC Filing (Articles of Organization)",
      "EIN (U.S. Tax Identification Number)",
      "Registered Agent Service – 1 Year",
      "Certificate of Good Standing",
      "Digital Asset–Focused Operating Agreement Template",
      "Corporate Veil Structuring Guidance",
      "Formation Support Throughout the Process",
    ].map((item, index) => (
      <motion.div
        key={index}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        className="flex items-start gap-4 bg-[#141417] border border-[#1f1f23] rounded-xl p-6 hover:border-emerald-500 transition-all duration-300 shadow-lg"
      >
        <span className="text-emerald-500 text-2xl mt-1">✔</span>
        <p className="text-slate-300 font-medium">{item}</p>
      </motion.div>
    ))}
  </div>
</div>


      {/* ================= FORMATION PROCESS ================= */}

      <div className="max-w-5xl mx-auto mb-24">
  <h2 className="text-3xl font-semibold text-center mb-12">
    Formation Process
  </h2>

  <div className="relative border-l-2 border-slate-700 pl-12 space-y-16">
    
    {/* Phase I */}
    <div className="relative">
      <div className="absolute -left-6 top-0 w-10 h-10 bg-emerald-500 rounded-full flex items-center justify-center text-white font-bold shadow-lg z-10">
        1
      </div>
      <div className="ml-6">
        <h3 className="text-xl font-semibold mb-3 text-emerald-500">
          Phase I – Entity Formation
        </h3>
        <p className="text-slate-300 mb-1">A $350 formation fee initiates the filing of your Wyoming LLC.</p>
        <p className="text-slate-400 mb-1">Approval is typically issued within 24–48 hours once submitted.</p>
        <p className="text-slate-400">Upon approval, you will receive official state documentation confirming the formation of your entity.</p>
      </div>
    </div>

    {/* Phase II */}
    <div className="relative">
      <div className="absolute -left-6 top-0 w-10 h-10 bg-emerald-500 rounded-full flex items-center justify-center text-white font-bold shadow-lg z-10">
        2
      </div>
      <div className="ml-6">
        <h3 className="text-xl font-semibold mb-3 text-emerald-500">
          Phase II – Structuring & Documentation
        </h3>
        <p className="text-slate-300 mb-1">Following LLC approval, the remaining $1,650 balance is processed.</p>
        <p className="text-slate-400">At this stage, your Operating Agreement is prepared and the entity structuring is finalized in alignment with digital asset holding.</p>
      </div>
    </div>

  </div>
</div>


      {/* ================= TOTAL ================= */}

      <div className="text-center mb-24">
        <h2 className="text-3xl font-semibold text-emerald-500">
          Total Engagement: $2,000
        </h2>
        <p className="text-slate-400 mt-2">
          Structured in two phases for clarity and efficiency.
        </p>
      </div>

      {/* ================= BEGIN FORMATION ================= */}

      <div className="text-center mb-16">
        <h2 className="text-3xl font-semibold mb-4">
          Begin Your Formation
        </h2>
        <p>
          If you are prepared to structure your digital holdings properly, please complete the formation details below.
        </p>
        <p className="text-slate-400 mt-2">
          Submissions are reviewed directly prior to filing.
        </p>
      </div>


      {/* FORM */}
      <div className="max-w-5xl mx-auto bg-[#141417]/80 border border-[#1f1f23] p-12 rounded-3xl shadow-2xl">
        <form onSubmit={handleSubmit} className="space-y-8">

          {/* ================= SECTION 1 ================= */}
<div>
  <h3 className="text-emerald-500 font-semibold mb-4">
    Section 1: Client Information
  </h3>

  <div className="grid md:grid-cols-2 gap-4">
    <input
      name="fullName"
      placeholder="Full Legal Name"
      value={formData.fullName}
      onChange={handleChange}
      className="p-3 rounded bg-slate-800 w-full"
      required
    />

    <input
      type="email"
      name="email"
      placeholder="Email Address"
      value={formData.email}
      onChange={handleChange}
      className="p-3 rounded bg-slate-800 w-full"
      required
    />

    <PhoneInput
      country="us"
      value={formData.phone}
      onChange={(value) =>
        setFormData({ ...formData, phone: value })
      }
      inputClass="!w-full !text-black"
    />

    <input
      name="address"
      placeholder="Residential Address"
      value={formData.address}
      onChange={handleChange}
      className="p-3 rounded bg-slate-800 w-full"
    />

    <input
      name="country"
      placeholder="Country of Residence"
      value={formData.country}
      onChange={handleChange}
      className="p-3 rounded bg-slate-800 w-full"
    />

    <input
      name="nationality"
      placeholder="Nationality"
      value={formData.nationality}
      onChange={handleChange}
      className="p-3 rounded bg-slate-800 w-full"
    />
  </div>
</div>


{/* ================= SECTION 2 ================= */}
<div>
  <h3 className="text-emerald-500 font-semibold mb-4">
    Section 2: Ownership Structure
  </h3>

  <div className="flex gap-6 mb-6">
    <label>
      <input
        type="radio"
        name="llcType"
        value="Single-Member"
        checked={formData.llcType === "Single-Member"}
        onChange={handleChange}
      />{" "}
      Single-Member
    </label>

    <label>
      <input
        type="radio"
        name="llcType"
        value="Multi-Member"
        checked={formData.llcType === "Multi-Member"}
        onChange={handleChange}
      />{" "}
      Multi-Member
    </label>
  </div>

  {formData.llcType === "Multi-Member" &&
    formData.members.map((member, index) => (
      <div key={index} className="bg-slate-900 p-6 rounded-lg mb-4 space-y-3">
        <h4 className="font-semibold">Member {index + 1}</h4>

        <input
          placeholder="Full Name"
          value={member.fullName}
          onChange={(e) =>
            handleMemberChange(index, "fullName", e.target.value)
          }
          className="p-3 rounded bg-slate-800 w-full"
        />

        <input
          placeholder="Address"
          value={member.address}
          onChange={(e) =>
            handleMemberChange(index, "address", e.target.value)
          }
          className="p-3 rounded bg-slate-800 w-full"
        />

        <input
          placeholder="Ownership %"
          value={member.ownership}
          onChange={(e) =>
            handleMemberChange(index, "ownership", e.target.value)
          }
          className="p-3 rounded bg-slate-800 w-full"
        />

        <input
          placeholder="Email"
          value={member.email}
          onChange={(e) =>
            handleMemberChange(index, "email", e.target.value)
          }
          className="p-3 rounded bg-slate-800 w-full"
        />

        <PhoneInput
          country="us"
          value={member.phone}
          onChange={(value) =>
            handleMemberChange(index, "phone", value)
          }
          inputClass="!w-full !text-black"
        />
      </div>
    ))}

  {formData.llcType === "Multi-Member" && (
    <button
      type="button"
      onClick={addMember}
      className="px-4 py-2 bg-emerald-600 rounded-lg"
    >
      + Add Member
    </button>
  )}
</div>


{/* ================= SECTION 3 ================= */}
<div>
  <h3 className="text-emerald-500 font-semibold mb-4">
    Section 3: LLC Name
  </h3>

  <input
    name="llcName"
    placeholder="Preferred LLC Name"
    value={formData.llcName}
    onChange={handleChange}
    className="p-3 rounded bg-slate-800 w-full mb-4"
  />

  <input
    placeholder="Backup Name 1"
    value={formData.backupNames[0]}
    onChange={(e) =>
      setFormData({
        ...formData,
        backupNames: [e.target.value, formData.backupNames[1]],
      })
    }
    className="p-3 rounded bg-slate-800 w-full mb-4"
  />

  <input
    placeholder="Backup Name 2"
    value={formData.backupNames[1]}
    onChange={(e) =>
      setFormData({
        ...formData,
        backupNames: [formData.backupNames[0], e.target.value],
      })
    }
    className="p-3 rounded bg-slate-800 w-full"
  />
</div>


{/* ================= SECTION 4 ================= */}
<div>
  <h3 className="text-emerald-500 font-semibold mb-4">
    Section 4: Formation Details
  </h3>

  <textarea
    name="businessPurpose"
    placeholder="Business Purpose"
    value={formData.businessPurpose}
    onChange={handleChange}
    className="p-3 rounded bg-slate-800 w-full mb-4"
  />

  <div className="flex gap-6">
    <label>
      <input
        type="radio"
        name="useRegisteredAgent"
        value="Yes"
        checked={formData.useRegisteredAgent === "Yes"}
        onChange={handleChange}
      />{" "}
      Use Our Registered Agent
    </label>

    <label>
      <input
        type="radio"
        name="useRegisteredAgent"
        value="No"
        checked={formData.useRegisteredAgent === "No"}
        onChange={handleChange}
      />{" "}
      Provide My Own Agent
    </label>
  </div>
</div>


{/* ================= SECTION 5 ================= */}
<div>
  <h3 className="text-emerald-500 font-semibold mb-4">
    Section 5: Responsible Party (IRS)
  </h3>

  <input
    name="responsiblePartyName"
    placeholder="Responsible Party Name"
    value={formData.responsiblePartyName}
    onChange={handleChange}
    className="p-3 rounded bg-slate-800 w-full mb-4"
  />

  <input
    name="responsiblePartyAddress"
    placeholder="Responsible Party Address"
    value={formData.responsiblePartyAddress}
    onChange={handleChange}
    className="p-3 rounded bg-slate-800 w-full"
  />
</div>


{/* ================= SECTION 6 ================= */}
<div>
  <h3 className="text-emerald-500 font-semibold mb-4">
    Section 6: Final Confirmation
  </h3>

  <label className="flex items-center gap-3">
    <input
      type="checkbox"
      name="finalConfirmation"
      checked={formData.finalConfirmation}
      onChange={handleChange}
    />
    I confirm that all information provided is accurate.
  </label>
</div>


{/* ================= SUBMIT ================= */}
<button
  type="submit"
  disabled={isSubmitting}
  className="w-full bg-emerald-600 py-4 rounded-xl font-semibold"
>
  {isSubmitting ? "Sending..." : "Submit Formation Request"}
</button>

        </form>
      </div>
    </div>
  );
}
