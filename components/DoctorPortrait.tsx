import Image from 'next/image';
import { doctor, doctorFullName } from '@/lib/content/doctor';

export default function DoctorPortrait({ priority = false }: { priority?: boolean }) {
  if (!doctor.photo) {
    return (
      <div className="portrait" aria-hidden="true">
        {doctor.firstName[0]}
        {doctor.lastName[0]}
      </div>
    );
  }
  return (
    <div className="portrait has-photo">
      <Image
        src={doctor.photo}
        alt={`${doctorFullName} – ${doctor.specialties.join(', ').toLowerCase()}`}
        fill
        sizes="(max-width: 820px) 260px, 300px"
        priority={priority}
      />
    </div>
  );
}
