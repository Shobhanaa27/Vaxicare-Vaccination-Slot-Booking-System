import { BrowserRouter, Routes, Route } from "react-router-dom"
import './App.css';
import LoginPage from "./Components/LoginComponent/LoginPage";
import RegisterUser from "./Components/LoginComponent/RegisterUser";
import AdminMenu from "./Components/LoginComponent/AdminMenu";
import CustomerMenu from "./Components/LoginComponent/CustomerMenu";
import MemberRegistration from "./Components/MemberComponent/MemberRegistration";
import MemberDetails from "./Components/MemberComponent/MemberDetails";
import BookingForm from "./Components/BookingComponent/BookingForm";
import AdminRegsitration from "./Components/AdminComponent/AdminRegistration";
import HealthCentreForm from "./Components/HealthCentreComponent/HealthCentreForm";
import AdminBookings from "./Components/AdminComponent/AdminBookings";
import BookingDetails from "./Components/AdminComponent/BookingDetails";
import BookingList from "./Components/BookingComponent/BookingList";
import HealthCentreList from "./Components/HealthCentreComponent/HealthCentreList";
import WelcomePage from "./Components/WelcomePage";
function App() {
  return (
    <div className="App">
      <BrowserRouter>
      <Routes>
      <Route path="/" element={<WelcomePage />} />
        <Route path="/LoginPage" element={<LoginPage />} />
        <Route path="/RegisterUser" element={<RegisterUser />} />
        <Route path="/AdminMenu" element={<AdminMenu />} />
        <Route path="/CustomerMenu" element={<CustomerMenu />} />
        <Route path="/LoginPage" element={<LoginPage />} />
        <Route path="/member-reg" element={<MemberRegistration/>}/>
        <Route path="/det" element={<MemberDetails/>}/>
        <Route path="/book" element={<BookingForm/>}/>
        <Route path="/regis" element={<AdminRegsitration/>}/>
        <Route path="/centre" element={<HealthCentreForm/>}/>
        <Route path="/admin-bookings" element={<AdminBookings/>}/>
        <Route path="/update-bookings/:bookingId" element={<BookingDetails />} />
        <Route path="/list" element={<BookingList/>}/>
        <Route path="/health-centre-list" element={<HealthCentreList/>}/>
        </Routes>
      </BrowserRouter>
     
    </div>
  );
}

export default App;
