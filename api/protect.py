from http.server import BaseHTTPRequestHandler
import json
import base64
import io
from pypdf import PdfReader, PdfWriter
from pypdf.constants import UserAccessPermissions

class handler(BaseHTTPRequestHandler):
    def do_OPTIONS(self):
        self.send_response(200)
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.send_header('Access-Control-Allow-Methods', 'POST, OPTIONS')
        self.end_headers()

    def do_POST(self):
        content_length = int(self.headers['Content-Length'])
        post_data = self.rfile.read(content_length)
        
        try:
            data = json.loads(post_data.decode('utf-8'))
            file_b64 = data.get('file')
            user_pwd = data.get('userPassword', '')
            owner_pwd = data.get('ownerPassword', '')
            
            if not owner_pwd.strip() or owner_pwd == user_pwd:
                raise ValueError("Choose a separate owner password.")

            file_bytes = base64.b64decode(file_b64)
            
            input_pdf = PdfReader(io.BytesIO(file_bytes))
            output_pdf = PdfWriter()
            
            for page in input_pdf.pages:
                output_pdf.add_page(page)
                
            output_pdf.encrypt(
                user_password=user_pwd,
                owner_password=owner_pwd,
                # PDF permission bits 7, 8 and 13–32 are reserved and must be set.
                # Preserve accessibility while requesting no printing, edits or copying.
                permissions_flag=UserAccessPermissions(0xFFFFF2C0),
                algorithm="AES-256"
            )
            
            output_stream = io.BytesIO()
            output_pdf.write(output_stream)
            encrypted_bytes = output_stream.getvalue()
            
            encrypted_b64 = base64.b64encode(encrypted_bytes).decode('utf-8')
            
            self.send_response(200)
            self.send_header('Content-type', 'application/json')
            self.send_header('Access-Control-Allow-Origin', '*')
            self.end_headers()
            
            response = {"success": True, "file": encrypted_b64}
            self.wfile.write(json.dumps(response).encode('utf-8'))
            
        except Exception as e:
            self.send_response(500)
            self.send_header('Content-type', 'application/json')
            self.send_header('Access-Control-Allow-Origin', '*')
            self.end_headers()
            response = {"success": False, "error": str(e)}
            self.wfile.write(json.dumps(response).encode('utf-8'))
