import { IsBoolean, IsOptional, IsInt, Min, Max } from 'class-validator';

export class UpdatePreferencesDto {
  @IsOptional()
  @IsBoolean()
  emailNotifications?: boolean;

  @IsOptional()
  @IsBoolean()
  pushNotifications?: boolean;

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(30)
  reminderDaysBefore?: number;

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(30)
  reminderDaysAfter?: number;
}
