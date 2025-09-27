import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, MutationRef, MutationPromise } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;




export interface AddTrackingUpdateData {
  trackingUpdate_insert: TrackingUpdate_Key;
}

export interface Carrier_Key {
  id: UUIDString;
  __typename?: 'Carrier_Key';
}

export interface GetShipmentData {
  shipment?: {
    id: UUIDString;
    trackingNumber: string;
    status: string;
  } & Shipment_Key;
}

export interface ListShipmentsData {
  shipments: ({
    id: UUIDString;
    trackingNumber: string;
    status: string;
  } & Shipment_Key)[];
}

export interface Shipment_Key {
  id: UUIDString;
  __typename?: 'Shipment_Key';
}

export interface TrackingUpdate_Key {
  id: UUIDString;
  __typename?: 'TrackingUpdate_Key';
}

export interface UpdateShipmentStatusData {
  shipment_update?: Shipment_Key | null;
}

export interface User_Key {
  id: UUIDString;
  __typename?: 'User_Key';
}

interface AddTrackingUpdateRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<AddTrackingUpdateData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<AddTrackingUpdateData, undefined>;
  operationName: string;
}
export const addTrackingUpdateRef: AddTrackingUpdateRef;

export function addTrackingUpdate(): MutationPromise<AddTrackingUpdateData, undefined>;
export function addTrackingUpdate(dc: DataConnect): MutationPromise<AddTrackingUpdateData, undefined>;

interface GetShipmentRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetShipmentData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<GetShipmentData, undefined>;
  operationName: string;
}
export const getShipmentRef: GetShipmentRef;

export function getShipment(): QueryPromise<GetShipmentData, undefined>;
export function getShipment(dc: DataConnect): QueryPromise<GetShipmentData, undefined>;

interface UpdateShipmentStatusRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<UpdateShipmentStatusData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<UpdateShipmentStatusData, undefined>;
  operationName: string;
}
export const updateShipmentStatusRef: UpdateShipmentStatusRef;

export function updateShipmentStatus(): MutationPromise<UpdateShipmentStatusData, undefined>;
export function updateShipmentStatus(dc: DataConnect): MutationPromise<UpdateShipmentStatusData, undefined>;

interface ListShipmentsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListShipmentsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListShipmentsData, undefined>;
  operationName: string;
}
export const listShipmentsRef: ListShipmentsRef;

export function listShipments(): QueryPromise<ListShipmentsData, undefined>;
export function listShipments(dc: DataConnect): QueryPromise<ListShipmentsData, undefined>;

