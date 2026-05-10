import React from "react";

interface GymCardProps {
  id: string;
  name: string;
  distance: number;
  rating: number;
  reviews: number;
  monthlyFee: number;
  amenities: string[];
  image: string;
  contactNumber: string;
}

export const GymCard: React.FC<GymCardProps> = ({
  name,
  distance,
  rating,
  reviews,
  monthlyFee,
  amenities,
  image,
  contactNumber,
}) => (
  <div className="bg-card rounded-lg overflow-hidden border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,107,0,0.1)]">
    {/* Image */}
    <div className="relative h-48 overflow-hidden bg-muted">
      <img
        src={image}
        alt={name}
        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
      />
      <div className="absolute top-3 right-3 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-semibold">
        {distance} km
      </div>
    </div>

    {/* Content */}
    <div className="p-4">
      <h3 className="font-display text-lg font-bold mb-2 text-foreground">
        {name}
      </h3>

      {/* Rating */}
      <div className="flex items-center gap-2 mb-3">
        <div className="flex">
          {Array.from({ length: 5 }).map((_, i) => (
            <span
              key={i}
              className={`text-lg ${
                i < Math.floor(rating) ? "text-primary" : "text-muted-foreground"
              }`}
            >
              ★
            </span>
          ))}
        </div>
        <span className="text-sm text-muted-foreground">
          ({reviews} reviews)
        </span>
      </div>

      {/* Fee */}
      <div className="mb-3 p-2 bg-secondary rounded text-center">
        <p className="text-primary font-bold text-lg">₹{monthlyFee}/month</p>
      </div>

      {/* Amenities */}
      <div className="flex flex-wrap gap-2 mb-4">
        {amenities.slice(0, 3).map((amenity, idx) => (
          <span
            key={idx}
            className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full border border-primary/30"
          >
            {amenity}
          </span>
        ))}
        {amenities.length > 3 && (
          <span className="text-xs text-muted-foreground px-2 py-1">
            +{amenities.length - 3} more
          </span>
        )}
      </div>

      {/* Contact Button */}
      <button className="w-full bg-primary text-primary-foreground font-display font-semibold py-2 rounded-lg hover:bg-primary/90 transition-all duration-200">
        Call: {contactNumber}
      </button>
    </div>
  </div>
);

interface TrainerCardProps {
  id: string;
  name: string;
  specialization: string;
  experience: number;
  rating: number;
  reviews: number;
  sessionFee: number;
  image: string;
  certifications: string[];
}

export const TrainerCard: React.FC<TrainerCardProps> = ({
  name,
  specialization,
  experience,
  rating,
  reviews,
  sessionFee,
  image,
  certifications,
}) => (
  <div className="bg-card rounded-lg overflow-hidden border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,107,0,0.1)]">
    {/* Image */}
    <div className="relative h-48 overflow-hidden bg-muted">
      <img
        src={image}
        alt={name}
        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
      />
      <div className="absolute top-3 left-3 bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-bold">
        {experience} YRS
      </div>
    </div>

    {/* Content */}
    <div className="p-4">
      <h3 className="font-display text-lg font-bold mb-1 text-foreground">
        {name}
      </h3>
      <p className="text-primary text-sm font-semibold mb-2">{specialization}</p>

      {/* Rating */}
      <div className="flex items-center gap-2 mb-3">
        <div className="flex">
          {Array.from({ length: 5 }).map((_, i) => (
            <span
              key={i}
              className={`text-sm ${
                i < Math.floor(rating) ? "text-primary" : "text-muted-foreground"
              }`}
            >
              ★
            </span>
          ))}
        </div>
        <span className="text-xs text-muted-foreground">({reviews})</span>
      </div>

      {/* Certifications */}
      <div className="flex flex-wrap gap-1 mb-3">
        {certifications.slice(0, 2).map((cert, idx) => (
          <span
            key={idx}
            className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded border border-primary/30"
          >
            {cert}
          </span>
        ))}
      </div>

      {/* Fee */}
      <div className="mb-3 p-2 bg-secondary rounded text-center">
        <p className="text-primary font-bold">₹{sessionFee}/session</p>
      </div>

      {/* Book Button */}
      <button className="w-full bg-primary text-primary-foreground font-display font-semibold py-2 rounded-lg hover:bg-primary/90 transition-all duration-200">
        Book Session
      </button>
    </div>
  </div>
);

interface SupplementCardProps {
  id: string;
  name: string;
  price: number;
  benefits: string[];
  rating: number;
  reviews: number;
  image: string;
  onAddToCart: () => void;
  inCart: boolean;
}

export const SupplementCard: React.FC<SupplementCardProps> = ({
  name,
  price,
  benefits,
  rating,
  reviews,
  image,
  onAddToCart,
  inCart,
}) => (
  <div className="bg-card rounded-lg overflow-hidden border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,107,0,0.1)]">
    {/* Image */}
    <div className="relative h-48 overflow-hidden bg-muted">
      <img
        src={image}
        alt={name}
        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
      />
    </div>

    {/* Content */}
    <div className="p-4">
      <h3 className="font-display text-lg font-bold mb-2 text-foreground">
        {name}
      </h3>

      {/* Rating */}
      <div className="flex items-center gap-2 mb-3">
        <div className="flex">
          {Array.from({ length: 5 }).map((_, i) => (
            <span
              key={i}
              className={`text-sm ${
                i < Math.floor(rating) ? "text-primary" : "text-muted-foreground"
              }`}
            >
              ★
            </span>
          ))}
        </div>
        <span className="text-xs text-muted-foreground">({reviews})</span>
      </div>

      {/* Benefits */}
      <div className="flex flex-wrap gap-1 mb-3">
        {benefits.slice(0, 2).map((benefit, idx) => (
          <span
            key={idx}
            className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded border border-primary/30"
          >
            {benefit}
          </span>
        ))}
      </div>

      {/* Price */}
      <div className="mb-3 p-2 bg-secondary rounded text-center">
        <p className="text-primary font-bold text-lg">₹{price}</p>
      </div>

      {/* Add to Cart */}
      <button
        onClick={onAddToCart}
        className={`w-full font-display font-semibold py-2 rounded-lg transition-all duration-200 ${
          inCart
            ? "bg-green-600 text-white hover:bg-green-700"
            : "bg-primary text-primary-foreground hover:bg-primary/90"
        }`}
      >
        {inCart ? "In Cart" : "Add to Cart"}
      </button>
    </div>
  </div>
);
