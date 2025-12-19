using Microsoft.OpenApi.Models;
using Swashbuckle.AspNetCore.SwaggerGen;

namespace ReactFinalProject.Filters
{
    public class FileUploadOperationFilter : IOperationFilter
    {
        public void Apply(OpenApiOperation operation, OperationFilterContext context)
        {
            var fileParams = context.ApiDescription.ParameterDescriptions
                .Where(p => p.ModelMetadata?.ModelType == typeof(IFormFile))
                .ToList();

            if (!fileParams.Any())
                return;

            operation.RequestBody = new OpenApiRequestBody
            {
                Content = new Dictionary<string, OpenApiMediaType>
                {
                    ["multipart/form-data"] = new OpenApiMediaType
                    {
                        Schema = new OpenApiSchema
                        {
                            Type = "object",
                            Properties = context.ApiDescription.ParameterDescriptions
                                .Where(p => p.Type != typeof(CancellationToken))
                                .ToDictionary(
                                    p => p.Name,
                                    p =>
                                    {
                                        if (p.ModelMetadata?.ModelType == typeof(IFormFile))
                                        {
                                            return new OpenApiSchema
                                            {
                                                Type = "string",
                                                Format = "binary",
                                                Nullable = !p.IsRequired
                                            };
                                        }
                                        else
                                        {
                                            // Handle complex types (like CreateProjectRequest)
                                            var schema = context.SchemaGenerator.GenerateSchema(p.Type, context.SchemaRepository);

                                            // If it's a complex object, expand its properties
                                            if (schema.Properties != null && schema.Properties.Any())
                                            {
                                                return schema;
                                            }

                                            return new OpenApiSchema
                                            {
                                                Type = "string"
                                            };
                                        }
                                    }
                                )
                                .ToDictionary(kv => kv.Key, kv => kv.Value),
                            Required = context.ApiDescription.ParameterDescriptions
                                .Where(p => p.IsRequired && p.Type != typeof(CancellationToken))
                                .Select(p => p.Name)
                                .ToHashSet()
                        }
                    }
                }
            };

            // Remove parameters from query string as they're now in the request body
            operation.Parameters.Clear();
        }
    }
}
