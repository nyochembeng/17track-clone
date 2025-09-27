const { queryRef, executeQuery, mutationRef, executeMutation, validateArgs } = require('firebase/data-connect');

const connectorConfig = {
  connector: 'example',
  service: '17track-clone',
  location: 'us-central1'
};
exports.connectorConfig = connectorConfig;

const addTrackingUpdateRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'AddTrackingUpdate');
}
addTrackingUpdateRef.operationName = 'AddTrackingUpdate';
exports.addTrackingUpdateRef = addTrackingUpdateRef;

exports.addTrackingUpdate = function addTrackingUpdate(dc) {
  return executeMutation(addTrackingUpdateRef(dc));
};

const getShipmentRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetShipment');
}
getShipmentRef.operationName = 'GetShipment';
exports.getShipmentRef = getShipmentRef;

exports.getShipment = function getShipment(dc) {
  return executeQuery(getShipmentRef(dc));
};

const updateShipmentStatusRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateShipmentStatus');
}
updateShipmentStatusRef.operationName = 'UpdateShipmentStatus';
exports.updateShipmentStatusRef = updateShipmentStatusRef;

exports.updateShipmentStatus = function updateShipmentStatus(dc) {
  return executeMutation(updateShipmentStatusRef(dc));
};

const listShipmentsRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListShipments');
}
listShipmentsRef.operationName = 'ListShipments';
exports.listShipmentsRef = listShipmentsRef;

exports.listShipments = function listShipments(dc) {
  return executeQuery(listShipmentsRef(dc));
};
