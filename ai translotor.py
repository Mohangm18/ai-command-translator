import json
import pandas as pd

# Sample English commands and their Spanish translations
command_data = [
    {"english": "Open the file", "spanish": "Abre el archivo", "category": "file_operation"},
    {"english": "Close the window", "spanish": "Cierra la ventana", "category": "window_operation"},
    {"english": "Save the document", "spanish": "Guarda el documento", "category": "file_operation"},
    {"english": "Print the page", "spanish": "Imprime la página", "category": "printing"},
    {"english": "Copy this text", "spanish": "Copia este texto", "category": "text_operation"},
    {"english": "Paste the content", "spanish": "Pega el contenido", "category": "text_operation"},
    {"english": "Delete this item", "spanish": "Elimina este elemento", "category": "editing"},
    {"english": "Undo last action", "spanish": "Deshaz la última acción", "category": "editing"},
    {"english": "Create new folder", "spanish": "Crear nueva carpeta", "category": "file_operation"},
    {"english": "Search for files", "spanish": "Buscar archivos", "category": "search"},
    {"english": "Turn on the lights", "spanish": "Enciende las luces", "category": "smart_home"},
    {"english": "Set alarm for 7 AM", "spanish": "Pon alarma para las 7 AM", "category": "time_management"},
    {"english": "Play music", "spanish": "Reproduce música", "category": "media_control"},
    {"english": "Stop the video", "spanish": "Para el video", "category": "media_control"},
    {"english": "Increase volume", "spanish": "Aumenta el volumen", "category": "audio_control"},
    {"english": "Decrease brightness", "spanish": "Disminuye el brillo", "category": "display_control"},
    {"english": "Send the email", "spanish": "Envía el correo", "category": "communication"},
    {"english": "Make a phone call", "spanish": "Hacer una llamada", "category": "communication"},
    {"english": "Check the weather", "spanish": "Consulta el clima", "category": "information"},
    {"english": "Set a reminder", "spanish": "Establece un recordatorio", "category": "scheduling"}
]

# Convert to DataFrame
df = pd.DataFrame(command_data)
print("Sample English-Spanish Command Translation Data:")
print(df.head(10))
print(f"\nTotal commands: {len(df)}")
print(f"Categories: {df['category'].unique()}")

# Save as CSV for use in the web application
df.to_csv('command_translations.csv', index=False)
print("\nData saved as 'command_translations.csv'")

# Also create JSON format for easier JavaScript integration
with open('command_translations.json', 'w', encoding='utf-8') as f:
    json.dump(command_data, f, ensure_ascii=False, indent=2)
print("Data also saved as 'command_translations.json'")