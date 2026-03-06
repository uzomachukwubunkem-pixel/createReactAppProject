import React, { Component } from 'react';
import './App.css';

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      person: {
        fullName: 'John Doe',
        bio: 'A passionate developer who loves React.',
        imgSrc: 'https://via.placeholder.com/150', // replace with any image URL
        profession: 'Software Engineer',
      },
      shows: false,
      mountTime: null, // will store the timestamp when component mounted
      timeSinceMount: 0, // seconds elapsed since mount
    };
  }

  componentDidMount() {
    // Record the mount timestamp
    this.setState({ mountTime: Date.now() });

    // Set up an interval to update timeSinceMount every second
    this.intervalId = setInterval(() => {
      this.setState((prevState) => ({
        timeSinceMount: Math.floor((Date.now() - prevState.mountTime) / 1000),
      }));
    }, 1000);
  }

  componentWillUnmount() {
    // Clean up the interval to prevent memory leaks
    clearInterval(this.intervalId);
  }

  toggleShow = () => {
    this.setState((prevState) => ({
      shows: !prevState.shows,
    }));
  };

  render() {
    const { person, shows, timeSinceMount } = this.state;

    return (
      <div className="App">
        <h1>Class-Based Component Example</h1>

        {/* Timer display */}
        <p>Time since component mounted: {timeSinceMount} seconds</p>

        {/* Toggle button */}
        <button onClick={this.toggleShow}>
          {shows ? 'Hide Profile' : 'Show Profile'}
        </button>

        {/* Conditional rendering of profile */}
        {shows && (
          <div style={{ marginTop: '20px' }}>
            <img src={person.imgSrc} alt={person.fullName} style={{ borderRadius: '50%' }} />
            <h2>{person.fullName}</h2>
            <p><strong>Profession:</strong> {person.profession}</p>
            <p><strong>Bio:</strong> {person.bio}</p>
          </div>
        )}
      </div>
    );
  }
}

export default App;