namespace ReactFinalProject
{
    public class Program
    {
        public static void Main(string[] args)
        {
            var builder = WebApplication.CreateBuilder(args);

            builder.Services.AddDependencies(builder.Configuration);

            var app = builder.Build();

            // Ensure wwwroot directory exists
            var wwwrootPath = Path.Combine(app.Environment.ContentRootPath, "wwwroot");
            if (!Directory.Exists(wwwrootPath))
            {
                Directory.CreateDirectory(wwwrootPath);
            }

            if (app.Environment.IsDevelopment())
            {
                app.UseSwagger();
                app.UseSwaggerUI();
            }

            app.UseHttpsRedirection();
            
            // Enable serving static files (for uploaded images)
            app.UseStaticFiles();
            
            app.UseCors();
            
            // Authentication must come before Authorization
            app.UseAuthentication();
            app.UseAuthorization();
            
            app.UseExceptionHandler();
            app.MapControllers();
            app.Run();
        }
    }
}
