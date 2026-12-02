# The centering bench as a container. Everything it writes goes to /data --
# mount a persistent volume there, or uploads and the Library vanish on restart.
FROM python:3.12-slim

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    BENCH_DATA=/data

WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt "gunicorn>=23"

COPY server.py jobs.py detect.py photo.py ./
COPY static ./static
COPY samples ./samples

RUN useradd --create-home bench && mkdir -p /data && chown bench /data
USER bench
VOLUME /data
EXPOSE 8787

# One worker on purpose: the bench keeps the sheet it is measuring in memory,
# so a second worker would answer requests about a sheet it never opened.
# Threads let the page keep polling progress while a big scan is analysed.
# --preload imports the app before forking, so a missing password stops the
# container instead of gunicorn rebooting the worker forever.
CMD ["gunicorn", "--preload", "--workers", "1", "--threads", "8", "--timeout", "600", \
     "--bind", "0.0.0.0:8787", "server:app"]
