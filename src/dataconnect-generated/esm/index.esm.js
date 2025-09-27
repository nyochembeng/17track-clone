import { queryRef, executeQuery, mutationRef, executeMutation, validateArgs } from 'firebase/data-connect';

export const connectorConfig = {
  connector: 'example',
  service: '17track-clone',
  location: 'us-central1'
};

export const addTrackingUpdateRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'AddTrackingUpdate');
}
addTrackingUpdateRef.operationName = 'AddTrackingUpdate';

export function addTrackingUpdate(dc) {
  return executeMutation(addTrackingUpdateRef(dc));
}

export const getShipmentRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetShipment');
}
getShipmentRef.operationName = 'GetShipment';

export function getShipment(dc) {
  return executeQuery(getShipmentRef(dc));
}

export const updateShipmentStatusRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateShipmentStatus');
}
updateShipmentStatusRef.operationName = 'UpdateShipmentStatus';

export function updateShipmentStatus(dc) {
  return executeMutation(updateShipmentStatusRef(dc));
}

export const listShipmentsRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListShipments');
}
listShipmentsRef.operationName = 'ListShipments';

export function listShipments(dc) {
  return executeQuery(listShipmentsRef(dc));
}

