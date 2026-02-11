import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ShieldCheck, Lock, Scale } from "lucide-react";
import { motion } from "framer-motion";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";

export default function CryptoLLCForm() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    country: "",
    nationality: "",
    llcType: "Single-Member",
    members: [
      { fullName: "", address: "", ownership: "", email: "", phone: "" },
    ],
    llcName: "",
    backupNames: ["", ""],
    stateOfFormation: "Wyoming",
    management: "Member-Managed",
    businessPurpose: "",
    useRegisteredAgent: "Yes",
    agentName: "",
    agentAddress: "",
    hasSSN: "No",
    responsiblePartyName: "",
    responsiblePartyAddress: "",
    finalConfirmation: false,
  });

  /* ---------------- FUNCTIONS ---------------- */

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleMemberChange = (index, e) => {
    const { name, value } = e.target;
    const members = [...formData.members];
    members[index][name] = value;
    setFormData((prev) => ({ ...prev, members }));
  };

  const addMember = () => {
    setFormData((prev) => ({
      ...prev,
      members: [
        ...prev.members,
        { fullName: "", address: "", ownership: "", email: "", phone: "" },
      ],
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    alert("Form Submitted Successfully!");
  };

  /* ---------------- CONTENT ---------------- */

  const whyWyomingCards = [
    {
      title: "Discretion & Privacy",
      text: "Wyoming does not publicly disclose LLC member or manager names. This provides an added layer of separation between you and your digital holdings.",
      icon: <Lock size={26} />,
    },
    {
      title: "Advanced Asset Protection",
      text: "Wyoming’s charging order protections limit creditor remedies to distributions only, helping preserve the integrity of the LLC’s underlying assets.",
      icon: <ShieldCheck size={26} />,
    },
    {
      title: "Legal Recognition of Digital Assets",
      text: "Wyoming law explicitly recognizes digital assets as property and accommodates smart contract frameworks, offering legal clarity unavailable in many jurisdictions.",
      icon: <Scale size={26} />,
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 px-6 py-16">

      {/* Back Button */}
      <button
        onClick={() => navigate("/") }
        className="mb-12 px-5 py-2 border border-slate-700 hover:border-emerald-500 hover:text-emerald-400 transition rounded-md text-sm"
      >
        ← Back to Home
      </button>

      {/* ================= HEADER ================= */}

      <div className="max-w-4xl mx-auto text-center mb-24">
        <h1 className="text-5xl md:text-6xl font-semibold mb-6">
          Wyoming Digital Asset LLC
        </h1>

        <h2 className="text-xl uppercase tracking-widest text-emerald-500 mb-6">
          Private Structuring for Cryptocurrency Holders
        </h2>

        <p className="text-sm text-slate-400 mb-8">
          Layah Heilpern Group
        </p>

        <p className="text-lg text-slate-300 max-w-3xl mx-auto">
          For serious digital asset holders, structure is not optional — it is foundational.
        </p>

        <p className="text-lg text-slate-400 max-w-3xl mx-auto mt-6">
          Wyoming has quietly established itself as the most sophisticated U.S. jurisdiction for digital asset entities, offering a modern legal framework built with cryptocurrency in mind.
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

      {/* Full Form */}
      <div className="max-w-5xl mx-auto bg-[#141417]/80 backdrop-blur-lg border border-[#1f1f23] p-12 rounded-3xl shadow-2xl mb-20">
        <h2 className="text-2xl font-semibold text-emerald-600 mb-10 text-center tracking-wide">
          WYOMING LLC FORMATION – CLIENT INTAKE FORM
        </h2>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Section 1: Client Info */}
          <div>
            <h3 className="font-semibold text-emerald-600 mb-4">Section 1: Client Information</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <input
                type="text"
                name="fullName"
                placeholder="Full Legal Name"
                value={formData.fullName}
                onChange={handleChange}
                className="p-3 rounded-lg border border-gray-300 w-full focus:outline-none focus:ring-2 focus:ring-emerald-400"
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                className="p-3 rounded-lg border border-gray-300 w-full focus:outline-none focus:ring-2 focus:ring-emerald-400"
                required
              />

              <div>
                <label className="text-sm font-medium text-slate-700">
                  Phone Number <span className="text-slate-400">(WhatsApp preferred)</span>
                </label>
                <div className="mt-2">
                  <PhoneInput
                    country={"us"}
                    enableSearch
                    value={formData.phone}
                    onChange={(phone) => setFormData(prev => ({ ...prev, phone }))}
                    inputClass="!w-full !py-3 !pl-14 !rounded-xl !border-slate-200 focus:!ring-2 focus:!ring-emerald-400"
                    containerClass="!w-full"
                    buttonClass="!border-slate-200 !rounded-l-xl"
                    required
                  />
                </div>
              </div>

              <input
                type="text"
                name="address"
                placeholder="Residential Address"
                value={formData.address}
                onChange={handleChange}
                className="p-3 rounded-lg border border-gray-300 w-full focus:outline-none focus:ring-2 focus:ring-emerald-400"
                required
              />
              <input
                type="text"
                name="country"
                placeholder="Country of Residence"
                value={formData.country}
                onChange={handleChange}
                className="p-3 rounded-lg border border-gray-300 w-full focus:outline-none focus:ring-2 focus:ring-emerald-400"
                required
              />
              <input
                type="text"
                name="nationality"
                placeholder="Nationality"
                value={formData.nationality}
                onChange={handleChange}
                className="p-3 rounded-lg border border-gray-300 w-full focus:outline-none focus:ring-2 focus:ring-emerald-400"
                required
              />
            </div>
          </div>

          {/* Section 2: Ownership */}
          <div>
            <h3 className="font-semibold text-emerald-600 mb-4">Section 2: Ownership Structure</h3>
            <div className="flex items-center gap-6 mb-4">
              <label className="flex items-center gap-2">
                <input type="radio" name="llcType" value="Single-Member" checked={formData.llcType==="Single-Member"} onChange={handleChange} />
                Single-Member
              </label>
              <label className="flex items-center gap-2">
                <input type="radio" name="llcType" value="Multi-Member" checked={formData.llcType==="Multi-Member"} onChange={handleChange} />
                Multi-Member
              </label>
            </div>

            {formData.llcType === "Multi-Member" && (
              <div className="space-y-4">
                {formData.members.map((member, index) => (
                  <div key={index} className="border border-gray-300 p-4 rounded-lg space-y-2">
                    <h4 className="font-medium text-emerald-600">Member {index+1}</h4>
                    <input type="text" name="fullName" placeholder="Full Legal Name" value={member.fullName} onChange={(e)=>handleMemberChange(index,e)} className="p-2 rounded-lg w-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-400" />
                    <input type="text" name="address" placeholder="Residential Address" value={member.address} onChange={(e)=>handleMemberChange(index,e)} className="p-2 rounded-lg w-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-400" />
                    <input type="number" name="ownership" placeholder="Ownership %" value={member.ownership} onChange={(e)=>handleMemberChange(index,e)} className="p-2 rounded-lg w-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-400" />
                    <input type="email" name="email" placeholder="Email" value={member.email} onChange={(e)=>handleMemberChange(index,e)} className="p-2 rounded-lg w-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-400" />
                    
                    <div>
                      <label className="text-sm font-medium text-slate-700">
                        Phone Number <span className="text-slate-400">(WhatsApp preferred)</span>
                      </label>
                      <div className="mt-2">
                        <PhoneInput
                          country={"us"}
                          enableSearch
                          value={member.phone}
                          onChange={(phone) => {
                            const members = [...formData.members];
                            members[index].phone = phone;
                            setFormData(prev => ({ ...prev, members }));
                          }}
                          inputClass="!w-full !py-3 !pl-14 !rounded-xl !border-slate-200 focus:!ring-2 focus:!ring-emerald-400"
                          containerClass="!w-full"
                          buttonClass="!border-slate-200 !rounded-l-xl"
                          required
                        />
                      </div>
                    </div>
                  </div>
                ))}
                <button type="button" onClick={addMember} className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 rounded-lg transition">+ Add Member</button>
              </div>
            )}
          </div>


          {/* Section 3: LLC Details */}
          <div>
  <h3 className="font-semibold text-emerald-600 mb-4">
    Section 3: LLC Details
  </h3>

  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
    <input
      type="text"
      name="llcName"
      placeholder="Preferred LLC Name"
      value={formData.llcName}
      onChange={handleChange}
      className="p-3 rounded-lg border border-gray-300 w-full focus:outline-none focus:ring-2 focus:ring-emerald-400"
    />

    <input
      type="text"
      name="backupNames[0]"
      placeholder="Backup Name Option #1"
      value={formData.backupNames[0]}
      onChange={(e) => {
        const backup = [...formData.backupNames];
        backup[0] = e.target.value;
        setFormData((prev) => ({ ...prev, backupNames: backup }));
      }}
      className="p-3 rounded-lg border border-gray-300 w-full focus:outline-none focus:ring-2 focus:ring-emerald-400"
    />

    <input
      type="text"
      name="backupNames[1]"
      placeholder="Backup Name Option #2"
      value={formData.backupNames[1]}
      onChange={(e) => {
        const backup = [...formData.backupNames];
        backup[1] = e.target.value;
        setFormData((prev) => ({ ...prev, backupNames: backup }));
      }}
      className="p-3 rounded-lg border border-gray-300 w-full focus:outline-none focus:ring-2 focus:ring-emerald-400"
    />

    <select
      name="stateOfFormation"
      value={formData.stateOfFormation}
      onChange={handleChange}
      className="p-3 rounded-lg border border-gray-300 w-full focus:outline-none focus:ring-2 focus:ring-emerald-400"
    >
      <option>Wyoming</option>
      <option>Other (Specify)</option>
    </select>

    <select
      name="management"
      value={formData.management}
      onChange={handleChange}
      className="p-3 rounded-lg border border-gray-300 w-full focus:outline-none focus:ring-2 focus:ring-emerald-400"
    >
      <option>Member-Managed</option>
      <option>Manager-Managed</option>
    </select>

    <textarea
      name="businessPurpose"
      placeholder="Business Purpose"
      value={formData.businessPurpose}
      onChange={handleChange}
      rows={5}  // you can adjust height
      className="p-3 rounded-lg border border-gray-300 w-full focus:outline-none focus:ring-2 focus:ring-emerald-400 col-span-1 md:col-span-2 resize-none"
    />
  </div>
</div>


          {/* Section 4: Registered Agent */}
          <div>
            <h3 className="font-semibold text-emerald-600 mb-4">Section 4: Registered Agent</h3>
            <div className="flex items-center gap-6 mb-4">
              <label className="flex items-center gap-2"><input type="radio" name="useRegisteredAgent" value="Yes" checked={formData.useRegisteredAgent==="Yes"} onChange={handleChange}/> Yes</label>
              <label className="flex items-center gap-2"><input type="radio" name="useRegisteredAgent" value="No" checked={formData.useRegisteredAgent==="No"} onChange={handleChange}/> No</label>
            </div>
            {formData.useRegisteredAgent==="No" && (
              <div className="space-y-2">
                <input type="text" name="agentName" placeholder="Registered Agent Name" value={formData.agentName} onChange={handleChange} className="p-3 rounded-lg border border-gray-300 w-full focus:outline-none focus:ring-2 focus:ring-emerald-400"/>
                <input type="text" name="agentAddress" placeholder="Registered Agent Address" value={formData.agentAddress} onChange={handleChange} className="p-3 rounded-lg border border-gray-300 w-full focus:outline-none focus:ring-2 focus:ring-emerald-400"/>
              </div>
            )}
          </div>

          {/* Section 5: EIN */}
          <div>
            <h3 className="font-semibold text-emerald-600 mb-4">Section 5: EIN (Tax ID)</h3>
            <div className="flex items-center gap-6 mb-4">
                <label htmlFor="">Do you have a U.S. SSN?</label>
              <label className="flex items-center gap-2"><input type="radio" name="hasSSN" value="Yes" checked={formData.hasSSN==="Yes"} onChange={handleChange}/> Yes</label>
              <label className="flex items-center gap-2"><input type="radio" name="hasSSN" value="No" checked={formData.hasSSN==="No"} onChange={handleChange}/> No</label>
            </div>
            <input type="text" name="responsiblePartyName" placeholder="Responsible Party Full Name" value={formData.responsiblePartyName} onChange={handleChange} className="p-3 rounded-lg border border-gray-300 w-full focus:outline-none focus:ring-2 focus:ring-emerald-400 mb-2"/>
            <input type="text" name="responsiblePartyAddress" placeholder="Responsible Party Address" value={formData.responsiblePartyAddress} onChange={handleChange} className="p-3 rounded-lg border border-gray-300 w-full focus:outline-none focus:ring-2 focus:ring-emerald-400"/>
          </div>

          {/* Final Confirmation */}
          <div>
            <label className="flex items-center gap-2">
              <input type="checkbox" name="finalConfirmation" checked={formData.finalConfirmation} onChange={handleChange}/>
              I confirm that all information provided is accurate and matches my legal identification.
            </label>
          </div>

          {/* Submit */}
          <button type="submit" className="w-full bg-emerald-600 text-white py-3 rounded-lg font-semibold hover:bg-emerald-500 transition">
            Submit Form
          </button>
        </form>
      </div>
    </div>
  );
}
