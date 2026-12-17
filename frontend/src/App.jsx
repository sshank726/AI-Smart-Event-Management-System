
import EventServices from "./components/EventServices";
import { useState } from "react";
import "./App.css";
import VenueList, { venues } from "./components/VenueList";
import VenueMap from "./components/VenueMap";
import Auth from "./components/Auth";
import { jsPDF } from "jspdf";
import Chatbot from "./components/Chatbot";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [eventType, setEventType] = useState("Wedding");
  const [location, setLocation] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [distance, setDistance] = useState("5");
  const [guests, setGuests] = useState(500);
  const [budget, setBudget] = useState(300000);
  const [selectedVenue, setSelectedVenue] = useState(null);
  const [showVenues, setShowVenues] = useState(false);
  const [showEventServices, setShowEventServices] = useState(false);
  const [decorationCost, setDecorationCost] = useState(0);
const [photographyCost, setPhotographyCost] = useState(0);
const [videographyCost, setVideographyCost] = useState(0);
const [cateringCost, setCateringCost] = useState(0);
const [foodDetails, setFoodDetails] = useState({
  foodType: "",
  selectedFoodItems: []
});
const totalEventCost =
  (Number(selectedVenue?.rent) || 0) +
  cateringCost +
  decorationCost +
  photographyCost +
  videographyCost;
const [showCatering, setShowCatering] = useState(false);
const [cateringStep, setCateringStep] = useState("buffet");
const [foodType, setFoodType] = useState("");
const [selectedCuisine, setSelectedCuisine] = useState("");
const [selectedFoodItems, setSelectedFoodItems] = useState([]);
const [bookingConfirmed, setBookingConfirmed] = useState(false);


  const handleSubmit = (e) => {
    e.preventDefault();

    if (!location || !eventDate || !startTime || !endTime) {
      alert("Please complete all event details.");
      return;
    }

    if (endTime <= startTime) {
      alert("End time must be after start time.");
      return;
    }
    setShowVenues(true);
    setSelectedVenue(null);

  };
  if (!isLoggedIn) {
  return <Auth onLogin={() => setIsLoggedIn(true)} />;
}
const downloadEventPDF = () => {
  if (!selectedVenue) {
    alert("Please select a convention hall first.");
    return;
  }

  const doc = new jsPDF();

  doc.setFontSize(20);
  doc.text("AI EVENT PLANNER", 20, 20);

  doc.setFontSize(15);
  doc.text("Event Plan Details", 20, 35);

  doc.setFontSize(12);
  doc.text(`Event Type: ${eventType}`, 20, 50);
  doc.text(`Location: ${location}`, 20, 60);
  doc.text(`Event Date: ${eventDate || "Not selected"}`, 20, 70);
  doc.text(`Start Time: ${startTime || "Not selected"}`, 20, 80);
  doc.text(`End Time: ${endTime || "Not selected"}`, 20, 90);
  doc.text(`Guests: ${guests}`, 20, 100);
  doc.text(`Budget: Rs. ${Number(budget).toLocaleString("en-IN")}`, 20, 110);

  doc.text("Selected Venue", 20, 130);
  doc.text(`Name: ${selectedVenue.name}`, 20, 145);
  doc.text(`Address: ${selectedVenue.address || selectedVenue.location}`, 20, 155);
  doc.text(`Capacity: ${selectedVenue.capacityRange || selectedVenue.capacity || "Not confirmed"}`, 20, 165);
  doc.text(`Distance: ${selectedVenue.calculatedDistance ?? "Not calculated"} km`, 20, 175);

  doc.text(
    `Hall Rent: ${selectedVenue.rent != null ? "Rs. " + selectedVenue.rent.toLocaleString("en-IN") : "Contact venue"}`,
    20,
    185
  );



  // Food and Catering Details
  let foodY = 210;

  doc.setFontSize(16);
  doc.text("FOOD & CATERING DETAILS", 20, foodY);

  foodY += 12;
  doc.setFontSize(11);

  doc.text(
    `Food Preference: ${foodDetails.foodType || "Not selected"}`,
    20,
    foodY
  );

  foodY += 10;
  doc.text("Selected Food Items:", 20, foodY);

  foodY += 8;

  const pageHeight = doc.internal.pageSize.getHeight();

  (foodDetails.selectedFoodItems || []).forEach((item, index) => {
    if (foodY > pageHeight - 20) {
      doc.addPage();
      foodY = 20;
    }

    doc.text(`${index + 1}. ${item}`, 25, foodY);
    foodY += 7;
  });

  // FINANCIAL BUDGET REPORT
  foodY += 15;

  if (foodY > pageHeight - 70) {
    doc.addPage();
    foodY = 20;
  }

  const pdfVenueRent = Number(selectedVenue?.rent) || 0;
  const pdfCateringCost = Number(cateringCost) || 0;
  const pdfDecorationCost = Number(decorationCost) || 0;
  const pdfPhotographyCost = Number(photographyCost) || 0;
  const pdfVideographyCost = Number(videographyCost) || 0;

  const pdfTotalExpenses =
    pdfVenueRent +
    pdfCateringCost +
    pdfDecorationCost +
    pdfPhotographyCost +
    pdfVideographyCost;

  const pdfEstimatedBudget = Number(budget) || 0;
  const pdfBalance = pdfEstimatedBudget - pdfTotalExpenses;

  doc.setFontSize(16);
  doc.text("FINANCIAL BUDGET REPORT", 20, foodY);

  foodY += 14;
  doc.setFontSize(11);

  const expenseRows = [
    ["Venue Rent", pdfVenueRent],
    ["Food & Catering", pdfCateringCost],
    ["Decoration", pdfDecorationCost],
    ["Photography", pdfPhotographyCost],
    ["Videography", pdfVideographyCost]
  ];

  expenseRows.forEach(([label, amount]) => {
    doc.text(label, 20, foodY);
    doc.text(`Rs. ${amount.toLocaleString("en-IN")}`, 190, foodY, {
      align: "right"
    });
    foodY += 9;
  });

  foodY += 3;
  doc.setFontSize(13);
  doc.text("Total Expenses", 20, foodY);
  doc.text(
    `Rs. ${pdfTotalExpenses.toLocaleString("en-IN")}`,
    190,
    foodY,
    { align: "right" }
  );

  foodY += 12;
  doc.setFontSize(11);

  doc.text(
    `Estimated Budget: Rs. ${pdfEstimatedBudget.toLocaleString("en-IN")}`,
    20,
    foodY
  );

  foodY += 9;

  doc.text(
    pdfBalance >= 0
      ? `Remaining Budget: Rs. ${pdfBalance.toLocaleString("en-IN")}`
      : `Over Budget: Rs. ${Math.abs(pdfBalance).toLocaleString("en-IN")}`,
    20,
    foodY
  );

  foodY += 9;

  doc.text(
    `Budget Used: ${
      pdfEstimatedBudget > 0
        ? ((pdfTotalExpenses / pdfEstimatedBudget) * 100).toFixed(1)
        : "N/A"
    }${pdfEstimatedBudget > 0 ? "%" : ""}`,
    20,
    foodY
  );

  doc.save("AI_Event_Plan.pdf");

};
if (showEventServices) {
  return (
    <EventServices
      onBack={() => setShowEventServices(false)}
      guests={guests}
      onDecorationCostChange={setDecorationCost}
      onPhotographyCostChange={setPhotographyCost}
      onVideographyCostChange={setVideographyCost}
      onCateringCostChange={setCateringCost}
      onFoodDetailsChange={setFoodDetails}
    />
  );
}

  return (
    <div className="app">

      <nav className="navbar">
        <h2>EventAI</h2>
        <span>Smart Event Planning</span>
      </nav>

      <section className="hero">
        <h1>Plan Your Perfect Event</h1>
        <p>
          Let AI organise your event, manage your budget
          and recommend the best venues.
        </p>
      </section>

      <section className="planner">

        <h2>Tell Us About Your Event</h2>

        <form onSubmit={handleSubmit}>

          <label>Event Type</label>
          <select
            value={eventType}
            onChange={(e) => setEventType(e.target.value)}
          >
            <option>Wedding</option>
            <option>Birthday</option>
            <option>Engagement</option>
            <option>Conference</option>
            <option>College Event</option>
            <option>Corporate Event</option>
          </select>

          <label>Preferred Location</label>
          <input
  type="text"
  list="karnataka-locations"
  placeholder="Select or enter a Karnataka location"
  value={location}
  onChange={(e) => setLocation(e.target.value)}
  required
/>

<datalist id="karnataka-locations">
  <option value="Bengaluru, Karnataka" />
  <option value="Mysuru, Karnataka" />
  <option value="Mangaluru, Karnataka" />
  <option value="Hassan, Karnataka" />
  <option value="Ballari, Karnataka" />
  <option value="Hubballi, Karnataka" />
  <option value="Dharwad, Karnataka" />
  <option value="Belagavi, Karnataka" />
  <option value="Shivamogga, Karnataka" />
  <option value="Udupi, Karnataka" />
  <option value="Tumakuru, Karnataka" />
  <option value="Davangere, Karnataka" />
  <option value="Vijayapura, Karnataka" />
  <option value="Kalaburagi, Karnataka" />
  <option value="Raichur, Karnataka" />
  <option value="Bidar, Karnataka" />
  <option value="Chikkamagaluru, Karnataka" />
  <option value="Kodagu, Karnataka" />
  <option value="Mandya, Karnataka" />
  <option value="Kolar, Karnataka" />
  <option value="Chitradurga, Karnataka" />
  <option value="Haveri, Karnataka" />
  <option value="Gadag, Karnataka" />
  <option value="Bagalkot, Karnataka" />
  <option value="Koppal, Karnataka" />
  <option value="Yadgir, Karnataka" />
  <option value="Chamarajanagar, Karnataka" />
  <option value="Ramanagara, Karnataka" />
  <option value="Chikkaballapur, Karnataka" />
  <option value="Uttara Kannada, Karnataka" />
  <option value="Vijayanagara, Karnataka" />
  <option value="Bengaluru Rural, Karnataka" />
  <option value="Dakshina Kannada, Karnataka" />
</datalist>

          <label>Event Date</label>
          <input
            type="date"
            value={eventDate}
            min={new Date().toISOString().split("T")[0]}
            onChange={(e) => setEventDate(e.target.value)}
            required
          />

          <label>Starting Time</label>
          <input
            type="time"
            value={startTime}
            onChange={(e) => setStartTime(e.target.value)}
            required
          />

          <label>Ending Time</label>
          <input
            type="time"
            value={endTime}
            min={startTime}
            onChange={(e) => setEndTime(e.target.value)}
            required
          />

          <label>Preferred Distance</label>
          <select
            value={distance}
            onChange={(e) => setDistance(e.target.value)}
          >
            <option value="2">Within 2 km</option>
            <option value="5">Within 5 km</option>
            <option value="10">Within 10 km</option>
            <option value="15">Within 15 km</option>
          </select>

          <label>Number of Guests</label>
          <input
            type="number"
            min="1"
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
            required
          />

          <label>Budget (₹)</label>
          <input
            type="number"
            min="1"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            required
          />

          <button type="submit">
            Generate My Event Plan
          </button>

        </form>
      </section>
      {showVenues && (
  <VenueList
    guests={guests}
    budget={budget}
    distance={distance}
    location={location}
    selectedVenue={selectedVenue}
    onSelect={setSelectedVenue}
  />
)}
{showVenues && (
  <VenueMap
  venues={venues}
  location={location}
  selectedVenue={selectedVenue}
  onSelect={setSelectedVenue}
/>
)}
{selectedVenue && (
  <div className="selected-venue">
    <h2> Your Selected Convention Hall </h2>

    <h3>{selectedVenue.name}</h3>

    <p>Location: {selectedVenue.location}</p>
<p>
  Distance: {
    selectedVenue.calculatedDistance == null
      ? "Not calculated"
      : `${selectedVenue.calculatedDistance} km`
  }
</p>

    <p>
  Capacity: {
    selectedVenue.capacityRange
      ? selectedVenue.capacityRange
      : selectedVenue.capacity != null
        ? `${selectedVenue.capacity} people`
        : "Not confirmed"
  }
</p>

    <h3>
      Hall Rent: ₹
     {selectedVenue.rent != null
  ? selectedVenue.rent.toLocaleString("en-IN")
  : "Contact venue"}
    </h3>

    <p>Venue selection successful!</p>
    <button
  type="button"
  onClick={downloadEventPDF}
  className="download-pdf-btn"
>
  Download Event Plan PDF
</button>
<button
  type="button"
  onClick={() => setShowEventServices(true)}
  className="download-pdf-btn"
>
  Continue to Event Services →
</button>
  </div>
)}

{selectedVenue && (
  <div className="event-cost-summary">
    <h2>💰 Your Event Cost Summary</h2>

    <div className="cost-row">
      <span>Venue Rent</span>
      <strong>
        ₹{(Number(selectedVenue.rent) || 0).toLocaleString("en-IN")}
      </strong>
    </div>
    <div className="cost-row">
  <span>Food & Catering</span>
  <strong>
    ₹{cateringCost.toLocaleString("en-IN")}
  </strong>
</div>

    <div className="cost-row">
      <span>Decoration</span>
      <strong>₹{decorationCost.toLocaleString("en-IN")}</strong>
    </div>

    <div className="cost-row">
      <span>Photography</span>
      <strong>₹{photographyCost.toLocaleString("en-IN")}</strong>
    </div>

    <div className="cost-row">
      <span>Videography</span>
      <strong>₹{videographyCost.toLocaleString("en-IN")}</strong>
    </div>

    <div className="cost-total">
      <span>Grand Total</span>
      <strong>₹{totalEventCost.toLocaleString("en-IN")}</strong>
    </div>
  </div>
)}

{selectedVenue && (
  <div className="final-booking-actions">
    <h2>Complete Your Event Plan</h2>
    <p>Review your event expenses and proceed.</p>

   
{!bookingConfirmed ? (
  <button
    type="button"
    onClick={() => setBookingConfirmed(true)}
    className="confirm-booking-btn"
  >
    Confirm Booking
  </button>
) : (
  <div className="booking-success">
    <h3>Booking Confirmation Successful!</h3>
    <p>Your event plan has been confirmed in this application.</p>
  </div>
)}

<button
  type="button"
  onClick={downloadEventPDF}
  className="download-pdf-btn"
>
  Download Budget Report PDF
</button>

  
  </div>
)}


      <footer>
        AI Event Planner © 2026
      </footer>

<Chatbot
  eventContext={{
    eventType: eventType,
    location: location,
    eventDate: eventDate,
    startTime: startTime,
    endTime: endTime,
    guests: guests,
    budget: budget,

    selectedVenue: selectedVenue
      ? {
          name: selectedVenue.name,
          address: selectedVenue.address || selectedVenue.location,
          rent: selectedVenue.rent
        }
      : null,

    foodDetails: foodDetails,

    estimatedCosts: {
      catering: cateringCost,
      decoration: decorationCost,
      photography: photographyCost,
      videography: videographyCost,
      total: totalEventCost
    }
  }}
/>


    </div>
  );
}

export default App;

