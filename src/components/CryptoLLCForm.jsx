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
    members: [{ fullName: "", address: "", ownership: "", email: "", phone: "" }],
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
      members: [...prev.members, { fullName: "", address: "", ownership: "", email: "", phone: "" }],
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    alert("Form Submitted Successfully!");
  };

  const whyWyomingCards = [
    {
      title: "Discretion & Privacy",
      text: "Wyoming does not publicly disclose LLC member or manager names, adding a layer of separation between you and your digital holdings.",
      icon: <Lock size={24} />,
    },
    {
      title: "Advanced Asset Protection",
      text: "Wyoming’s charging order protections limit creditor remedies to distributions only, helping preserve the integrity of the LLC’s underlying assets.",
      icon: <ShieldCheck size={24} />,
    },
    {
      title: "Legal Recognition of Digital Assets",
      text: "Wyoming law explicitly recognizes digital assets as property and accommodates smart contract frameworks, offering legal clarity unavailable in many jurisdictions.",
      icon: <Scale size={24} />,
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-gray-900 px-6 py-10">
      {/* Back Button */}
      <button
        onClick={() => navigate("/")}
        className="mb-8 px-4 py-2 bg-slate-300 hover:bg-slate-200 rounded-lg transition font-medium"
      >
        ← Back to Home
      </button>

      {/* Header */}
      <div className="max-w-5xl mx-auto mb-12 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-emerald-600 mb-4">
          Wyoming Digital Asset LLC
        </h1>
        <h2 className="text-xl md:text-2xl font-semibold mb-4">
          Private Structuring for Cryptocurrency Holders
        </h2>
        <p className="text-gray-700 max-w-3xl mx-auto">
          Layah Heilpern Group — For serious digital asset holders, structure is not optional. Wyoming has quietly established itself as the most sophisticated U.S. jurisdiction for digital asset entities, offering a modern legal framework built with cryptocurrency in mind.
        </p>
      </div>

      {/* Why Wyoming Cards */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10 mb-12">
        {whyWyomingCards.map((card, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            className="relative bg-white rounded-2xl shadow-xl p-8 pt-16 text-center"
          >
            {/* Icon */}
            <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-emerald-600 text-white w-16 h-16 rounded-full flex items-center justify-center shadow-lg">
              {card.icon}
            </div>

            <h3 className="text-lg font-semibold text-gray-900 mb-2">{card.title}</h3>
            <p className="text-gray-700 text-sm">{card.text}</p>
          </motion.div>
        ))}
      </div>

      {/* Full Form */}
      <div className="max-w-5xl mx-auto bg-white p-10 rounded-2xl shadow-xl">
        <h2 className="text-2xl font-bold text-emerald-600 mb-8 text-center">
          🏢 WYOMING LLC FORMATION – CLIENT INTAKE FORM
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
            <h3 className="font-semibold text-emerald-600 mb-4">Section 3: LLC Details</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <input type="text" name="llcName" placeholder="Preferred LLC Name" value={formData.llcName} onChange={handleChange} className="p-3 rounded-lg border border-gray-300 w-full focus:outline-none focus:ring-2 focus:ring-emerald-400"/>
              <input type="text" name="backupNames[0]" placeholder="Backup Name Option #1" value={formData.backupNames[0]} onChange={(e)=>{const backup=[...formData.backupNames]; backup[0]=e.target.value; setFormData(prev=>({...prev,backupNames:backup}))}} className="p-3 rounded-lg border border-gray-300 w-full focus:outline-none focus:ring-2 focus:ring-emerald-400"/>
              <input type="text" name="backupNames[1]" placeholder="Backup Name Option #2" value={formData.backupNames[1]} onChange={(e)=>{const backup=[...formData.backupNames]; backup[1]=e.target.value; setFormData(prev=>({...prev,backupNames:backup}))}} className="p-3 rounded-lg border border-gray-300 w-full focus:outline-none focus:ring-2 focus:ring-emerald-400"/>
              <select name="stateOfFormation" value={formData.stateOfFormation} onChange={handleChange} className="p-3 rounded-lg border border-gray-300 w-full focus:outline-none focus:ring-2 focus:ring-emerald-400">
                <option>Wyoming</option>
                <option>Other (Specify)</option>
              </select>
              <select name="management" value={formData.management} onChange={handleChange} className="p-3 rounded-lg border border-gray-300 w-full focus:outline-none focus:ring-2 focus:ring-emerald-400">
                <option>Member-Managed</option>
                <option>Manager-Managed</option>
              </select>
              <input type="text" name="businessPurpose" placeholder="Business Purpose" value={formData.businessPurpose} onChange={handleChange} className="p-3 rounded-lg border border-gray-300 w-full focus:outline-none focus:ring-2 focus:ring-emerald-400 col-span-2"/>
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
