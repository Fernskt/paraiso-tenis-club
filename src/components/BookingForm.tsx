"use client";
import { SetStateAction, useState } from "react";
import { motion } from "motion/react";
import { Calendar as CalendarIcon, Clock, User, Send, Sparkles } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Calendar } from "./ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { Badge } from "./ui/badge";
import { format } from "date-fns";
import { es } from "date-fns/locale";

const HORARIOS = [
	"08:00",
  "08:30",
	"09:00",
  "09:30",
	"10:00",
  "10:30",
	"11:00",
  "11:30",
	"12:00",
  "12:30",
	"13:00",
  "13:30",
	"14:00",
  "14:30",
	"15:00",
  "15:30",
	"16:00",
  "16:30",
	"17:00",
  "17:30",
	"18:00",
  "18:30",
	"19:00",
  "19:30",
	"20:00",
  "20:30",
	"21:00",
  "21:30",
	"22:00",
  "22:30",
];

export function BookingForm() {
	const [nombre, setNombre] = useState("");
	const [deporte, setDeporte] = useState("");
	const [duracion, setDuracion] = useState("");
	const [fecha, setFecha] = useState<Date>();
	const [horario, setHorario] = useState("");
	const [open, setOpen] = useState(false);

	const [tarifaReducida, setTarifaReducida] = useState(false);

	// Actualizar tarifa reducida cuando cambia el horario
	const handleHorarioChange = (value: string) => {
		setHorario(value);
		const esTarifaReducida = parseInt(value.split(":")[0]) < 18;
		setTarifaReducida(esTarifaReducida);
	};

	const generarMensajeWhatsApp = () => {
		if (!nombre || !deporte || !duracion || !fecha || !horario) {
			return "Completa todos los campos para generar tu reserva";
		}

		const fechaFormateada = format(fecha, "dd/MM/yyyy", { locale: es });

		return `Hola, quiero reservar una cancha de ${deporte}, duración ${duracion}, el día ${fechaFormateada} a las ${horario}. Mi nombre es ${nombre}. ¿Hay disponibilidad?`;
	};

	const enviarWhatsApp = () => {
		const mensaje = generarMensajeWhatsApp();
		const mensajeCodificado = encodeURIComponent(mensaje);
		const url = `https://wa.me/5491160428780?text=${mensajeCodificado}`;
		window.open(url, "_blank");
	};

	const formularioCompleto = nombre && deporte && duracion && fecha && horario;

	// Función para deshabilitar domingos (día 0) y fechas pasadas
	const isDayDisabled = (date: Date) => {
		const today = new Date();
		today.setHours(0, 0, 0, 0);

		// Deshabilitar si es domingo (día 0) o si es anterior a hoy
		return date.getDay() === 0 || date < today;
	};

	return (
		<motion.div
			initial={{ opacity: 0, scale: 0.95, y: 30 }}
			whileInView={{ opacity: 1, scale: 1, y: 0 }}
			viewport={{ once: true }}
			transition={{ duration: 0.8, ease: "easeOut" }}
		>
			<Card className="p-8 md:p-12 bg-gray-900/80 backdrop-blur-xl shadow-2xl border-2 border-green-500/30 max-w-4xl mx-auto relative">
				{/* Decoración de fondo */}
				<div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-green-500/10 to-transparent rounded-full blur-3xl" />
				<div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-yellow-500/10 to-transparent rounded-full blur-3xl" />

				{/* Líneas decorativas */}
				<motion.div
					className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-green-500 to-transparent"
					animate={{ opacity: [0.5, 1, 0.5] }}
					transition={{ duration: 2, repeat: Infinity }}
				/>

				<div className="relative z-10">
					<motion.div
						initial={{ opacity: 0, y: -20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ delay: 0.2 }}
						className="text-center mb-10"
					>
						<h2 className="mb-3 uppercase tracking-wider text-white text-4xl md:text-5xl">
							Reservá tu Cancha
						</h2>
						<p className="text-gray-400 text-lg">
							Completá el formulario y confirmá por WhatsApp
						</p>
					</motion.div>

					<div className="space-y-6">
						{/* Nombre */}
						<motion.div
							className="space-y-2"
							initial={{ opacity: 0, x: -20 }}
							whileInView={{ opacity: 1, x: 0 }}
							viewport={{ once: true }}
							transition={{ delay: 0.3 }}
						>
							<Label
								htmlFor="nombre"
								className="flex items-center gap-2 uppercase text-xs tracking-wider text-gray-300"
							>
								<User className="w-4 h-4 text-green-500" />
								Nombre completo
							</Label>
							<Input
								id="nombre"
								placeholder="Tu nombre"
								value={nombre}
								onChange={(e) => setNombre(e.target.value)}
								className="h-14 text-base border-2 border-gray-700 bg-gray-800/50 text-white placeholder:text-gray-500 focus:border-green-500 transition-all"
							/>
						</motion.div>

						{/* Deporte y Duración en Grid */}
						<div className="grid md:grid-cols-2 gap-6">
							{/* Deporte */}
							<motion.div
								className="space-y-2"
								initial={{ opacity: 0, x: -20 }}
								whileInView={{ opacity: 1, x: 0 }}
								viewport={{ once: true }}
								transition={{ delay: 0.4 }}
							>
								<Label
									htmlFor="deporte"
									className="uppercase text-xs tracking-wider text-gray-300"
								>
									Deporte
								</Label>
								<Select
									value={deporte}
									onValueChange={setDeporte}
									disabled={false}
								>
									<SelectTrigger className="h-14 text-base border-2 border-gray-700 bg-gray-800/50 text-white">
										<SelectValue placeholder="Selecciona deporte" />
									</SelectTrigger>
									<SelectContent className="bg-gray-800 border-gray-700">
										<SelectItem
											value="Tenis"
											className="text-white"
										>
											🎾 Tenis (7 canchas)
										</SelectItem>
										<SelectItem
											value="Paddle"
											className="text-white"
										>
											🏓 Paddle (8 canchas)
										</SelectItem>
									</SelectContent>
								</Select>
							</motion.div>

							{/* Duración */}
							<motion.div
								className="space-y-2"
								initial={{ opacity: 0, x: 20 }}
								whileInView={{ opacity: 1, x: 0 }}
								viewport={{ once: true }}
								transition={{ delay: 0.4 }}
							>
								<Label className="uppercase text-xs tracking-wider text-gray-300">
									Duración
								</Label>
								<RadioGroup
									value={duracion}
									onValueChange={setDuracion}
									className="flex gap-4 h-14"
								>
									<div className="flex items-center space-x-2 flex-1">
										<RadioGroupItem
											value="1 hora"
											id="1h"
											className="cursor-pointer border-gray-600 text-green-500"
										/>
										<Label
											htmlFor="1h"
											className="cursor-pointer text-white"
										>
											1 hora
										</Label>
									</div>
									<div className="flex items-center space-x-2 flex-1">
										<RadioGroupItem
											value="1 hora y media"
											id="1h30"
											className="cursor-pointer border-gray-600 text-green-500"
										/>
										<Label
											htmlFor="1h30"
											className="cursor-pointer text-white"
										>
											1h 30min
										</Label>
									</div>
								</RadioGroup>
							</motion.div>
						</div>

						{/* Fecha y Horario en Grid */}
						<div className="grid md:grid-cols-2 gap-6">
							{/* Fecha */}
							<motion.div
								className="space-y-2"
								initial={{ opacity: 0, x: -20 }}
								whileInView={{ opacity: 1, x: 0 }}
								viewport={{ once: true }}
								transition={{ delay: 0.5 }}
							>
								<Label className="flex items-center gap-2 uppercase text-xs tracking-wider text-gray-300">
									<CalendarIcon className="w-4 h-4 text-blue-500" />
									Fecha
									<span className="text-xs text-gray-500 ml-auto">
										(Cerrado los domingos)
									</span>
								</Label>
								{/* Temporal: render inline para probar */}
								<Popover open={open} onOpenChange={setOpen}>
									<PopoverTrigger asChild>
										<Button
											className="w-full h-14 text-base border-2 border-gray-700 bg-gray-800/50 text-white justify-start px-4"
											aria-label="Seleccionar fecha"
										>
											<CalendarIcon className="w-4 h-4 mr-3 text-blue-400" />
											{fecha
												? format(fecha, "dd/MM/yyyy", { locale: es })
												: "Selecciona una fecha"}
										</Button>
									</PopoverTrigger>

									<PopoverContent
										side="bottom"
										align="start"
										sideOffset={5}
										className="p-0 bg-transparent border-0 z-50"
									>
										<div className="p-0 bg-gray-800 rounded-lg shadow-lg">
											<Calendar
												mode="single"
												selected={fecha}
												onSelect={(date: Date | undefined) => {
													setFecha(date);
													setOpen(false);
												}}
												disabled={isDayDisabled}
												locale={es}
												className="calendar-light-theme text-white"
											/>
										</div>
									</PopoverContent>
								</Popover>
							</motion.div>

							{/* Horario */}
							<motion.div
								className="space-y-2"
								initial={{ opacity: 0, x: 20 }}
								whileInView={{ opacity: 1, x: 0 }}
								viewport={{ once: true }}
								transition={{ delay: 0.5 }}
							>
								<Label
									htmlFor="horario"
									className="flex items-center gap-2 uppercase text-xs tracking-wider text-gray-300"
								>
									<Clock className="w-4 h-4 text-orange-500" />
									Horario
									{tarifaReducida && (
										<motion.span
											initial={{ scale: 0 }}
											animate={{ scale: 1 }}
											className="ml-auto"
										>
											<Badge className="bg-green-500 text-white border-green-400">
												<Sparkles className="w-3 h-3 mr-1" />
												Tarifa reducida
											</Badge>
										</motion.span>
									)}
								</Label>
								<Select
									value={horario}
									onValueChange={handleHorarioChange}
								>
									<SelectTrigger className="h-14 text-base border-2 border-gray-700 bg-gray-800/50 text-white">
										<SelectValue placeholder="Selecciona horario" />
									</SelectTrigger>
									<SelectContent className="bg-gray-800 border-gray-700">
										{HORARIOS.map((hora) => {
											const esReducida = parseInt(hora.split(":")[0]) < 18;
											return (
												<SelectItem key={hora} value={hora} className="text-white">
													<div className="flex items-center gap-2">
														{hora} hs
														{esReducida && (
															<span className="text-xs text-green-400">
																🟢 Tarifa reducida
															</span>
														)}
													</div>
												</SelectItem>
											);
										})}
									</SelectContent>
								</Select>
							</motion.div>
						</div>

						{/* Vista previa del mensaje */}
						<motion.div
							initial={{ opacity: 0, y: 10 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: 0.6 }}
							className="bg-gray-800/50 p-5 rounded-lg border-2 border-gray-700"
						>
							<p className="text-xs uppercase tracking-wider text-gray-400 mb-2">
								Vista previa del mensaje:
							</p>
							<p className="text-sm italic text-gray-300">
								{generarMensajeWhatsApp()}
							</p>
						</motion.div>

						{/* Botón de WhatsApp */}
						<motion.div
							whileHover={{ scale: 1.02 }}
							whileTap={{ scale: 0.98 }}
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: 0.7 }}
						>
							<Button
								onClick={enviarWhatsApp}
								disabled={!formularioCompleto}
								className="w-full h-16 text-xl bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 cursor-pointer uppercase tracking-wider shadow-lg hover:shadow-green-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
							>
								<Send className="w-6 h-6 mr-2" />
								Reservar por WhatsApp
							</Button>
						</motion.div>
					</div>
				</div>
			</Card>
		</motion.div>
	);
}