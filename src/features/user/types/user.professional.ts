export type Location = {
    latitude: number;
    longitude: number;
};

export type LocationPickerProps = {
    currentLocation?: Location | undefined,
    onClose: () => void;
    onLocationSelect: (location: Location) => void;
};

export type LocationMarkerProps = {
    initialPosition?: Location,
    onLocationSelect: (location: Location) => void;
    setInitialPosition: React.Dispatch<React.SetStateAction<Location>>;
};

export type LocationSearchProps = {
    setInitialPosition: React.Dispatch<React.SetStateAction<Location>>;
    onLocationSelect: (location: Location) => void;
};