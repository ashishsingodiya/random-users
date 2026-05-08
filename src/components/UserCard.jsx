import { Calendar, Mail, MapPin, Phone } from "lucide-react";

const UserCard = ({ user }) => {
  const { picture, name, email, phone, location, dob } = user;
  const fullName = `${name.title} ${name.first} ${name.last}`;

  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 p-6 flex flex-col items-center border border-gray-100 overflow-hidden relative group">
      <div className="absolute top-0 w-full h-24 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-t-2xl opacity-80 group-hover:opacity-100 transition-opacity"></div>

      <img src={picture.large} alt={fullName} className="w-24 h-24 rounded-full mb-4 border-4 border-white shadow-md relative z-10 bg-white" />

      <h2 className="text-xl font-bold text-gray-800 relative z-10">{fullName}</h2>

      <div className="flex items-center text-gray-500 text-sm mb-6 mt-1">
        <Mail className="w-4 h-4 mr-1.5" />
        <span className="truncate max-w-[200px]">{email}</span>
      </div>

      <div className="w-full text-left bg-gray-50 rounded-xl p-4 space-y-3">
        <div className="flex items-center text-sm text-gray-700">
          <Phone className="w-4 h-4 mr-3 text-indigo-500" />
          <span>{phone}</span>
        </div>

        <div className="flex items-center text-sm text-gray-700">
          <MapPin className="w-4 h-4 mr-3 text-indigo-500" />
          <span className="truncate">
            {location.city}, {location.country}
          </span>
        </div>

        <div className="flex items-center text-sm text-gray-700">
          <Calendar className="w-4 h-4 mr-3 text-indigo-500" />
          <span>{dob.age} years old</span>
        </div>
      </div>
    </div>
  );
};

export default UserCard;
