/**
 * Form utilities – React Hook Form + Zod helpers.
 *
 * Usage example:
 *  import { useForm } from 'react-hook-form';
 *  import { zodResolver } from '@hookform/resolvers/zod';
 *  import { loginSchema, type LoginFormData } from '@/lib/validations';
 *
 *  const { control, handleSubmit } = useForm<LoginFormData>({
 *    resolver: zodResolver(loginSchema),
 *  });
 */

export { zodResolver } from "@hookform/resolvers/zod";
export { Controller, useController, useForm } from "react-hook-form";
export { z } from "zod";

