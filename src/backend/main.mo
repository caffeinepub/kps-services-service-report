import Map "mo:core/Map";
import Text "mo:core/Text";
import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";
import Storage "blob-storage/Storage";
import MixinStorage "blob-storage/Mixin";

actor {
  include MixinStorage();

  type ServiceReport = {
    id : Text;
    customerName : Text;
    customerAddress : Text;
    equipmentDetails : Text;
    serviceDocumentation : Text;
    sparePartsUsed : Text;
    observations : Text;
    declaration : Text;
    signaturePhoto : Storage.ExternalBlob;
  };

  let reports = Map.empty<Text, ServiceReport>();

  public shared ({ caller }) func createServiceReport(
    id : Text,
    customerName : Text,
    customerAddress : Text,
    equipmentDetails : Text,
    serviceDocumentation : Text,
    sparePartsUsed : Text,
    observations : Text,
    declaration : Text,
    signaturePhoto : Storage.ExternalBlob,
  ) : async () {
    let report : ServiceReport = {
      id;
      customerName;
      customerAddress;
      equipmentDetails;
      serviceDocumentation;
      sparePartsUsed;
      observations;
      declaration;
      signaturePhoto;
    };
    reports.add(id, report);
  };

  public query ({ caller }) func getServiceReport(id : Text) : async ServiceReport {
    switch (reports.get(id)) {
      case (null) { Runtime.trap("Service report with ID " # id # " does not exist") };
      case (?report) { report };
    };
  };

  public query ({ caller }) func getAllServiceReports() : async [ServiceReport] {
    reports.values().toArray();
  };
};
