import React, { Component } from "react";
import { Calendar, momentLocalizer } from "react-big-calendar";
import moment from "moment";
import "./ticket.css";
import withDragAndDrop from "react-big-calendar/lib/addons/dragAndDrop";

import "react-big-calendar/lib/addons/dragAndDrop/styles.css";
import "react-big-calendar/lib/css/react-big-calendar.css";

const localizer = momentLocalizer(moment);
const DnDCalendar = withDragAndDrop(Calendar);

class App extends Component {
  state = {
    events: [
      
    ],
  };

  // handleSelect = ({ start, end }) => {
  //   const title = window.prompt('Enter event title')
  //   if (title) {
  //     this.setState({
  //       events: [
  //         ...this.state.events,
  //         { start, end, title },
  //       ],
  //     })
  //   }
  // }

  onEventResize = (data) => {
    const { start, end } = data;

    this.setState((state) => {
      state.events[0].start = start;
      state.events[0].end = end;
      return { events: [...state.events] };
    });
  };

  onEventDrop = (data) => {
    console.log(data);
  };

  render() {
    return (
      <div className="App">
        <DnDCalendar
          selectable
          onSelectSlot={this.handleSelect}
          defaultDate={moment().toDate()}
          defaultView="month"
          // events={this.state.events}
          localizer={localizer}
          // onEventDrop={this.onEventDrop}
          // onEventResize={this.onEventResize}
          resizable
          style={{ height: "100vh" }}
        />
      </div>
    );
  }
}

export default App;
