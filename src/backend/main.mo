import Time "mo:core/Time";
import Array "mo:core/Array";
import Map "mo:core/Map";
import List "mo:core/List";
import Text "mo:core/Text";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";

actor {
  type ContactSubmission = {
    name : Text;
    email : Text;
    phone : Text;
    service : Text;
    message : Text;
    timestamp : Time.Time;
  };

  let submissions = Map.empty<Text, ContactSubmission>();

  public shared ({ caller }) func submitForm(name : Text, email : Text, phone : Text, service : Text, message : Text) : async () {
    if (name.isEmpty()) {
      Runtime.trap("Name is required");
    };

    if (email.isEmpty() and phone.isEmpty()) {
      Runtime.trap("Either email or phone is required");
    };

    let timestamp = Time.now();
    let submission : ContactSubmission = {
      name;
      email;
      phone;
      service;
      message;
      timestamp;
    };

    submissions.add(timestamp.toText(), submission);
  };

  public query ({ caller }) func getAllSubmissions() : async [ContactSubmission] {
    if (not Principal.equal(caller, Principal.fromText("2vxsx-fae"))) {
      Runtime.trap("Admin only");
    };
    switch (submissions.size()) {
      case (0) { [] };
      case (1) { [submissions.values().toArray()[0]] };
      case (_) {
        submissions.values().toArray();
      };
    };
  };
};
